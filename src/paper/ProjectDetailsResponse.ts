interface ProjectDetailsResponse {
  versions: Version[]
}
interface Version {
  version: {
    id: string,
    support: {
      status: string
    }
  },
  builds: number[]
}