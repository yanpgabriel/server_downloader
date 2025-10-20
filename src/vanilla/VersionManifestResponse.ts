interface VersionManifestResponse {
  latest: {
    release: string
    snapshot: string
  },
  versions: VersionManifest[]
}

interface VersionManifest {
  id: string,
  type: string,
  url: string
}