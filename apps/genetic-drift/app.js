library("shiny")
library("shinyWidgets")
library("ggplot2")

simulate = function(N, p0, generations, replicates) {
  rows = []
  for (r of seq_len(replicates)) {
    freq = p0
    for (g of seq(0, generations)) {
      rows.push({ replicate: r, generation: g, p: freq })
      freq = rbinom(1, 2 * N, freq) / (2 * N)
    }
  }
  return rows
}

ui = fluidPage(
  wellPanel(
    h2("Parâmetros"),
    fluidRow(
      column(3, sliderTextInput("N", "Tamanho da população", c(10, 20, 50, 100, 200, 500, 1000, 2000, 5000), 100)),
      column(3, sliderInput("p0", "Frequência inicial", 0.02, 0.98, 0.5, 0.01)),
      column(3, sliderInput("replicates", "Réplicas", 1, 100, 20)),
      column(3, sliderInput("generations", "Gerações", 10, 1000, 200))
    ),
    actionButton("rerun", "Rodar de novo")
  ),
  fluidRow(
    column(6, plotOutput("trajectories")),
    column(6, plotOutput("final"))
  )
)

server = function(input, output) {
  populations = reactive(function() {
    input.rerun
    return simulate(input.N, input.p0, input.generations, input.replicates)
  })

  output.trajectories = renderPlot(function() {
    pops = populations()
    return ggplot(pops, aes("generation", "p", { group: "replicate" }),
      geom_line(aes({ colour: paste0("outras ", input.replicates - 1, " réplicas") }), { alpha: 0.3 }),
      geom_line(aes({ colour: "população em foco" }), { data: pops.filter((d) => d.replicate == 1), linewidth: 0.7 }),
      labs({ title: "Frequência ao longo das gerações", x: "geração", y: "frequência do alelo A" }),
      ylim(0, 1)
    )
  })

  output.final = renderPlot(function() {
    final = populations().filter((d) => d.generation == input.generations)
    return ggplot(final, aes("p"),
      geom_histogram({ binwidth: 0.1, boundary: 0 }),
      labs({ title: "Frequência na última geração", x: "frequência final do alelo A", y: "número de populações" }),
      xlim(0, 1)
    )
  })
}

shinyApp(ui, server)
