# MCP (Model Context Protocol)

### Introducción

Es un protocolo de comunicación que está revolucionando la forma en que los modelos de lenguaje, como ChatGPT y Claude, se conectan con el mundo exterior. Este protocolo permite la interacción efectiva entre modelos de inteligencia artificial y servicios externos como APIs y bases de datos, incluso, ejecutar funciones en el sistema de archivos del computador, ofreciendo acciones más complejas y en tiempo real.

### Diagrama de procesamiento

1. **Cliente**: Un desarrollador interactúa con el modelo de IA.
2. **Acción**: El desarrollador solicita una acción específica (por ejemplo, crear un repositorio).
3. **MCP**: El MCP actúa como intermediario entre la IA y un servidor externo.
4. **Respuesta**: El servidor procesa la solicitud y responde a la IA, que luego presenta la información al usuario.

### Diferencias entre RAG y MCP

Un **RAG** (Retriever-Augmented Generation) se enfoca en proporcionar información a través de documentos, texto y referencias, pero carece de la capacidad para interactuar con sistemas o bases de datos. Por otro lado, un **MCP** está diseñado para ofrecer superpoderes en la gestión de datos y la interacción con sistemas. Esto permite una adaptabilidad y funcionalidad que un RAG no puede proporcionar.

### MCP Inspector

Al utilizar el Inspector, podemos:

- Probar nuestros servidores sin depender de la nube
- Realizar llamadas rápidas y obtener respuestas al instante
- Tener un mejor control y visibilidad sobre el comportamiento del MCP

|             | Descripción                                              |
| ----------- | -------------------------------------------------------- |
| **Comando** | `npx @modelcontextprotocol/inspector <comando>`          |
| **Ejemplo** | `npx @modelcontextprotocol/inspector npx -y tsx main.ts` |

---

**_Créditos_**

👉 Documentación: [https://github.com/modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)  
👉 [https://midu.dev/curso/intensivo-mcp](https://midu.dev/curso/intensivo-mcp)
