import { ServerVanilla } from "./vanilla/ServerVanilla"
import { ServerPaper } from "./paper/ServerPaper"

const args = Bun.argv.slice(2)

const serverType = args[0]?.toLowerCase() || "vanilla"
const version = args[1] || "latest"

async function main() {
  if (!["vanilla", "paper"].includes(serverType)) {
    console.error("❌ Tipo de servidor inválido! Use 'vanilla' ou 'paper'")
    console.log("\nUso: bun run src/index.ts <tipo> <versão>")
    console.log("Exemplos:")
    console.log("  bun run src/index.ts vanilla latest")
    console.log("  bun run src/index.ts vanilla 1.21.10")
    console.log("  bun run src/index.ts paper latest")
    console.log("  bun run src/index.ts paper 1.21.8")
    process.exit(1)
  }

  console.log(`🚀 Iniciando download do servidor ${serverType.toUpperCase()}`)
  console.log(`📦 Versão: ${version}\n`)

  try {
    let serverInstance

    switch (serverType) {
      case "bukkit":
        console.log("Bukkit not supported yet.")
        break
      case "paper":
        serverInstance = new ServerPaper()
        break
      case "vanilla":
      default:
        serverInstance = new ServerVanilla()
    }

    if (!serverInstance) {
      process.exit(1)
    }

    await serverInstance.setup(version)
    console.log("\n✅ Download concluído com sucesso!")
  } catch (error) {
    console.error("\n❌ Erro durante o download:", error)
    process.exit(1)
  }
}

main()