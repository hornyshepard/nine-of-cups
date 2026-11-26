import Foundation
import Security
import Capacitor

// The app's own view controller (Main.storyboard points here), so it can add plugins that live in this project.
class NineViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(TokenStorePlugin())
        bridge?.registerPluginInstance(DbStorePlugin())
    }
}

// The account token in the Keychain. The token is the person's only identity: iOS can clear the
// web view's localStorage when space runs low, and then history and Plus would be lost.
// Keychain items stay on this device only (not in iCloud backups) and survive that clean-up.
// The client calls it with Capacitor.nativePromise('TokenStore', 'get' | 'set' | 'remove', { key, value }).
@objc(TokenStorePlugin)
public class TokenStorePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "TokenStorePlugin"
    public let jsName = "TokenStore"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "get", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "set", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "remove", returnType: CAPPluginReturnPromise),
    ]

    private let service = Bundle.main.bundleIdentifier ?? "com.nineofcups.app"

    private func query(_ key: String) -> [String: Any] {
        [kSecClass as String: kSecClassGenericPassword,
         kSecAttrService as String: service,
         kSecAttrAccount as String: key]
    }

    @objc func get(_ call: CAPPluginCall) {
        guard let key = call.getString("key") else { return call.reject("key is required") }
        var q = query(key)
        q[kSecReturnData as String] = true
        q[kSecMatchLimit as String] = kSecMatchLimitOne
        var item: CFTypeRef?
        let status = SecItemCopyMatching(q as CFDictionary, &item)
        if status == errSecItemNotFound { return call.resolve(["value": NSNull()]) }
        guard status == errSecSuccess, let data = item as? Data, let value = String(data: data, encoding: .utf8) else {
            return call.reject("Keychain read failed (\(status))")
        }
        call.resolve(["value": value])
    }

    @objc func set(_ call: CAPPluginCall) {
        guard let key = call.getString("key"), let value = call.getString("value") else {
            return call.reject("key and value are required")
        }
        let data = Data(value.utf8)
        let update: [String: Any] = [kSecValueData as String: data]
        var status = SecItemUpdate(query(key) as CFDictionary, update as CFDictionary)
        if status == errSecItemNotFound {
            var add = query(key)
            add[kSecValueData as String] = data
            add[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
            status = SecItemAdd(add as CFDictionary, nil)
        }
        status == errSecSuccess ? call.resolve() : call.reject("Keychain write failed (\(status))")
    }

    @objc func remove(_ call: CAPPluginCall) {
        guard let key = call.getString("key") else { return call.reject("key is required") }
        let status = SecItemDelete(query(key) as CFDictionary)
        status == errSecSuccess || status == errSecItemNotFound ? call.resolve() : call.reject("Keychain delete failed (\(status))")
    }
}

// The app's data: one SQLite file, made by sql.js in the web view (client/localapi.js), kept in
// Application Support where iOS does not clear it. It travels as base64 in both directions.
// The client calls it with Capacitor.nativePromise('DbStore', 'read' | 'write', { data }).
@objc(DbStorePlugin)
public class DbStorePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "DbStorePlugin"
    public let jsName = "DbStore"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "read", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "write", returnType: CAPPluginReturnPromise),
    ]

    private func fileURL() throws -> URL {
        let dir = try FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true)
        return dir.appendingPathComponent("nine.sqlite")
    }

    @objc func read(_ call: CAPPluginCall) {
        do {
            let url = try fileURL()
            guard FileManager.default.fileExists(atPath: url.path) else { return call.resolve(["data": NSNull()]) }
            call.resolve(["data": try Data(contentsOf: url).base64EncodedString()])
        } catch {
            call.reject("Could not read the data file: \(error.localizedDescription)")
        }
    }

    @objc func write(_ call: CAPPluginCall) {
        guard let b64 = call.getString("data"), let data = Data(base64Encoded: b64) else {
            return call.reject("data must be base64")
        }
        do {
            try data.write(to: try fileURL(), options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
            call.resolve()
        } catch {
            call.reject("Could not save the data file: \(error.localizedDescription)")
        }
    }
}
