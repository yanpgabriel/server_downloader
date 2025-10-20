import { downloadJar, getJson } from "../utils";

export class ServerVanilla implements ServerType {
  async getVersionManifest(): Promise<VersionManifestResponse> {
    return getJson("https://launchermeta.mojang.com/mc/game/version_manifest.json")
  }

  async getDetails(versions: any, selectedRelease: string): Promise<ManifestDetailsResponse> {
    const latest = versions.latest
    const release = selectedRelease == "latest" ? latest.release : selectedRelease
    const version = versions.versions.find((v: { id: any; type: string }) => v.id === release && v.type === "release")
    if (!version) throw new Error("Version not found")
    return getJson(version.url)
  }

  async setup(release: string = "latest") {
    console.log("Setup do Minecraft ServerVanilla")
    const versions = await this.getVersionManifest()
    const details = await this.getDetails(versions, release)
    if(await Bun.file(`${details.id}.jar`).exists()) {
      return console.log("Version already downloaded.")
    }
    await downloadJar(`${details.id}.jar`, details.downloads.server.url)
  }
}
