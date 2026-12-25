After completing and verifying project changes, commit and push them to the tracking branch by default unless the user requests otherwise. Keep unrelated changes out of the commit.

For app or question bank changes, also bump the Android version, rebuild and verify Study.apk, then publish it as the latest GitHub Release from the pushed commit unless the user requests otherwise. Check the signing certificate against the previous release and verify the downloaded asset. Keep the signing key private and preserve update compatibility.
