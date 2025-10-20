import { downloadJar, getJson } from "../utils";

export class ServerPaper implements ServerType {
  async getProjectDetails(): Promise<ProjectDetailsResponse> {
    return await getJson("https://fill.papermc.io/v3/projects/paper/versions")
  }

  async getBuildsDetails(version: string): Promise<BuildDetailsResponse[]> {
    return await getJson(`https://fill.papermc.io/v3/projects/paper/versions/${version}/builds`)
  }

  async getLatestStableBuild(versions: Version[]): Promise<DownloadBuildDetails | undefined> {
    const paperSupportedVersions = versions.filter(v => v.version.support.status === "SUPPORTED").map(v => v.version.id)
    for (const paperSupportedVersionsKey of paperSupportedVersions) {
      const paperBuilds = await this.getBuildsDetails(paperSupportedVersionsKey)
      const stablesBuilds = paperBuilds.filter(b => b.channel === "STABLE")
      if (stablesBuilds.length === 0) continue
      return stablesBuilds[0].downloads["server:default"]
    }
  }

  async setup(version: string = "latest") {
    console.log("Setup do Minecraft ServerPaper")
    const paperVersions = await this.getProjectDetails()
    const versions = paperVersions.versions
    const latestStableBuild = await this.getLatestStableBuild(versions)
    if (!latestStableBuild) throw new Error("Build not found")

    if (await Bun.file(latestStableBuild.name).exists()) {
      return console.log("Version already downloaded.")
    }
    await downloadJar(latestStableBuild.name, latestStableBuild.url)

  }
}
