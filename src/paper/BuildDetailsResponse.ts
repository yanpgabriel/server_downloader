interface BuildDetailsResponse {
  id: number,
  time: string,
  channel: string,
  downloads: {
    "server:default": DownloadBuildDetails
  }
}

interface DownloadBuildDetails {
  name: string,
  size: number,
  url: string
}