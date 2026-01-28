---
description: How to build and deploy the React Native Expo app to the Google Play Store
---

# Deploying to Google Play Store (Android)

This guide walks you through using **EAS (Expo Application Services)** to build and submit your app.

## Prerequisites
1.  **Google Play Developer Account**: You must have a paid account ($25 one-time fee).
2.  **Expo Account**: Sign up at [expo.dev](https://expo.dev).

## Step 1: Install EAS CLI
You need the EAS command line tool to build and submit.
```powershell
npm install -g eas-cli
```

## Step 2: Login to Expo
Log in to your Expo account via the terminal.
```powershell
eas login
```

## Step 3: Configure Project
1.  **Update app.json**: Ensure you have a unique `package` name (e.g., `com.yourname.workoutapp`) in the `android` section.
    ```json
    "android": {
      "package": "com.lekan.workoutapp",
      "versionCode": 1
    }
    ```
2.  **Initialize EAS**:
    ```powershell
    eas build:configure
    ```
    - Choose `Android` on the prompt.
    - This creates an `eas.json` file.

## Step 4: Create a Build
Run the build command for Android. This runs on Expo's servers.
```powershell
eas build --platform android --profile production
```
- Wait for the build to finish.
- Once done, it will give you an `.aab` (Android App Bundle) file link.

## Step 5: Submit to Play Store
You can let EAS handle the upload directly to the Play Console.
1.  **Generate a Service Account Key** from Google Cloud Console (linked to your Play Console).
2.  **Run Submission**:
    ```powershell
    eas submit -p android
    ```
    - Follow the prompts to upload your Service Account Key.
    - Select the build you just created.

## Step 6: Release Testing
1.  Go to **Google Play Console**.
2.  Find your app release (usually in "Internal Testing" or "Production" >> "Releases").
3.  Review and rollout the release!

## Pro Tips
- **Increment versionCode**: Every time you upload a update, you MUST increase the `versionCode` in `app.json` (e.g., 1 -> 2).
- **Icons**: Ensure you have a high-res icon in `assets/icon.png`.
