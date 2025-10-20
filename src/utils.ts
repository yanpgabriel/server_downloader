export async function getJson(url: string) {
  const response = await fetch(url)
  return response.json()
}

export async function downloadJar(filename: string, url: string) {
  console.log(`Baixando arquivo de ${url}...`)
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Erro ao baixar: ${response.statusText}`)
  }
  // Salva o arquivo usando Bun.write
  await Bun.write(filename, response)
  console.log(`Download concluído: ${filename}`)
}

export * from "./utils"