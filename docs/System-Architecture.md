

# Student Management System – System Architecture

```mermaid
flowchart TD
    A["User"] --> B["Frontend<br/>HTML + CSS + JavaScript"]
    B -->|"HTTP Fetch API"| C["Spring Boot REST API"]
    C --> D["StudentController"]
    D --> E["StudentService"]
    E --> F["StudentRepository / JDBC"]
    F --> G[("MySQL Database<br/>studentdb")]
    G --> F
    F --> E
    E --> D
    D -->|"JSON Response"| B
    B --> H["Dashboard & Student Records"]
```

![System Architecture](image-1.png)
