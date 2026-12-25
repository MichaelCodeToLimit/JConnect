**Early beta.** This is the fourth test build of the JConnect app for Android.

## What's new in beta 4

- **Pair with just the code.** Type the pairing code in **Add Computer** and there's no address to enter when the app has found the computer on your network. If it found several, choose yours and the code goes with it.
- **Shared sessions.** The app says when someone else joins, leaves or records the computer you're using. The computer needs a newer JConnect than the desktop betas on the website for this.

## Updating

Beta 3 offers this update on its home screen. **Have beta 1 or 2? Uninstall it first:** since beta 3, JConnect is signed with its own release key, so newer versions can't install over them. You'll need to add your computers again.

## Download

- **JConnect-0.1.0-beta.4.apk**: Android 8.0 or later, phones, tablets and TVs, 31 MB
- SHA-256: `b228d652f646ee8d4d80cc8c9f35f20880c22d367f4d457d97673f2826d6394a`
- Signing certificate SHA-256: `8F:0C:D5:EC:9A:70:31:76:7F:1E:AB:86:1E:07:2B:FD:85:55:A3:C1:A2:B8:5C:C2:7B:39:42:1B:14:37:F6:CD`

It's the same file the JConnect website offers.

## Install

1. Uninstall beta 1 or 2 if you have it.
2. Open the APK on your phone or tablet. The first time, Android asks you to allow installing apps from your browser or file manager. On a TV, install it with an app such as Downloader, or with `adb install`.
3. Open JConnect and tap **Add Computer**.

The phone or TV needs to be on the same network as the computer, or on the same private network such as Tailscale.

## Known limits

- It connects to your computers. It doesn't share the phone's or TV's own screen.
- The TV layout has been tested in a window the size of a TV screen, not yet on a real TV.
- It isn't on Google Play yet.
