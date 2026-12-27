/**
 * Centralized metadata & verified GitHub download links for the ToolNami Android APKs.
 * Updating APK_VERSION / APK_FILE_SIZE_LABEL updates every download button across the app.
 */
export const GITHUB_REPO_URL =
  "https://github.com/heyaniket065/Claude-ToolNami-next-level-experiment-mod";

export const APK_VERSION = "1.1.0";
export const APK_BUILD_CODE = 2;
export const APK_PACKAGE_ID = "app.toolnami.hub";
export const APK_FILENAME = `ToolNami-v${APK_VERSION}.apk`;
export const APK_AISTUDIO_FILENAME = `ToolNami-AI-Studio-v${APK_VERSION}.apk`;
export const APK_MIN_ANDROID = "Android 7.0+";
export const APK_FILE_SIZE_LABEL = "163 KB";
export const APK_LIVE_URL = "https://toolnami.lovable.app";

export const APK_DOWNLOAD_URL = `${GITHUB_REPO_URL}/raw/refs/heads/main/public/downloads/${APK_FILENAME}`;
export const APK_AISTUDIO_DOWNLOAD_URL = `${GITHUB_REPO_URL}/raw/refs/heads/main/public/downloads/${APK_AISTUDIO_FILENAME}`;
export const APK_GITHUB_FILE_URL = `${GITHUB_REPO_URL}/blob/main/public/downloads/${APK_FILENAME}`;
export const APK_WEB_MIRROR_URL = `${APK_LIVE_URL}/downloads/${APK_FILENAME}`;
export const APK_LATEST_URL = `${GITHUB_REPO_URL}/releases/latest`;
export const APK_RELEASES_URL = `${GITHUB_REPO_URL}/releases/tag/v${APK_VERSION}`;
