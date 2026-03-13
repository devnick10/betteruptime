import { app } from "./app.js"
import { config } from "./config.js"

app.listen(3001, () => {
    console.log(`HTTP server is running at PORT ${config.PORT}`)
})