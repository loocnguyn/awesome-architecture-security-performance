# Software Architecture Resources

A curated reading and reference list for learning how to design, document, and maintain software systems.

## Learn system design

Open these when you want to understand how web services, databases, caches, and distributed systems fit together.

- [System Design 101](https://github.com/ByteByteGoHq/system-design-101): Explains common backend systems, protocols, and architecture concepts using simple visual diagrams.
- [System Design Primer](https://github.com/donnemartin/system-design-primer): Covers core building blocks of large systems, including caching, load balancing, and data partitioning.
- [Software Design Study Path](https://github.com/joebew42/study-path): Organizes an open learning path covering software design principles, development practices, and architecture basics.
- [Breakscale](https://github.com/workersio/breakscale): Lets you build a simulated distributed system, increase traffic load, and watch how components fail.
- [Distributed Systems Reading List](https://github.com/madd86/awesome-system-design): Collects curated resources and reading links about distributed systems and system design.
- [Front-End System Design Resources](https://github.com/greatfrontend/awesome-front-end-system-design): Gathers guides on designing client-side architecture, state management, caching, and web performance.

## Architecture styles and patterns

Open these when you want to compare ways of structuring code, modules, services, and cloud workloads.

- [Design Patterns for Humans](https://github.com/nilbuild/design-patterns-for-humans): Explains classic object-oriented design patterns in plain language with short, readable examples.
- [Design Patterns Reading List](https://github.com/DovAmir/awesome-design-patterns): Lists curated resources covering software design patterns and system architecture patterns across languages.
- [Software Architecture Resources](https://github.com/mehdihadeli/awesome-software-architecture): Collects articles, videos, and guides for learning software architecture styles, patterns, and design principles.
- [Java Design Patterns](https://github.com/iluwatar/java-design-patterns): Demonstrates software design patterns through runnable Java code examples and short explanations.
- [Python Patterns](https://github.com/faif/python-patterns): Collects idiomatic implementations of common software design patterns written in Python.
- [Go Patterns](https://github.com/tmrts/go-patterns): Catalogs design patterns, concurrency recipes, and idioms written in Go.
- [Microservices Resource List](https://github.com/mfornos/awesome-microservices): Indexes curated resources covering microservice architecture principles, patterns, and supporting technologies.
- [Google Cloud Microservices Demo](https://github.com/GoogleCloudPlatform/microservices-demo): Shows a cloud sample application with 10 microservices communicating over gRPC on Kubernetes and Istio.
- [Serverless Patterns](https://github.com/aws-samples/serverless-patterns): Provides architecture templates showing how cloud functions, queues, and managed services connect together.

## Domain-driven design and events

Open these when your software models complex business rules or communicates across boundaries using domain events.

- [Welcome to DDD](https://github.com/ddd-crew/welcome-to-ddd): Defines core Domain-Driven Design terms and concepts to help beginners build a shared vocabulary.
- [DDD Starter Modelling Process](https://github.com/ddd-crew/ddd-starter-modelling-process): Walks step by step through modelling a problem domain when starting with Domain-Driven Design.
- [Bounded Context Canvas](https://github.com/ddd-crew/bounded-context-canvas): Offers a structured template for designing, reviewing, and documenting each bounded context in a system.
- [DDD Resource List](https://github.com/heynickc/awesome-ddd): Collects curated resources on Domain-Driven Design, CQRS, Event Sourcing, and Event Storming.
- [Domain-Driven Hexagon](https://github.com/Sairyss/domain-driven-hexagon): Explains Domain-Driven Design, hexagonal architecture, and tactical patterns with TypeScript code examples.
- [Event-Driven Architecture Resources](https://github.com/lutzh/awesome-event-driven-architecture): Curates articles, guides, and references focused on designing event-driven software systems.
- [Event Sourcing in .NET](https://github.com/oskardudycz/EventSourcing.NetCore): Provides hands-on tutorials and working examples for implementing Event Sourcing in .NET applications.
- [EventCatalog](https://github.com/event-catalog/eventcatalog): Builds a documentation catalog for mapping events, services, and domains in an architecture.

## Reference apps and templates by stack

Open these when you want to read real folder structures and working code in your chosen language.

### .NET

Open these when building web APIs, modular monoliths, or microservices with C# and ASP.NET Core.

- [eShop Reference App](https://github.com/dotnet/eShop): Implements a reference .NET eCommerce application demonstrating service layout and integration patterns.
- [Clean Architecture by Jason Taylor](https://github.com/jasontaylordev/CleanArchitecture): Provides a Clean Architecture solution template for organizing ASP.NET Core applications into layers.
- [Clean Architecture by Ardalis](https://github.com/ardalis/CleanArchitecture): Offers a Clean Architecture starter template for ASP.NET Core structured around domain projects.
- [Sample .NET Core CQRS API](https://github.com/kgrzybek/sample-dotnet-core-cqrs-api): Demonstrates a .NET Core REST API using CQRS, raw SQL, DDD, and Clean Architecture.
- [Modular Monolith with DDD](https://github.com/kgrzybek/modular-monolith-with-ddd): Shows a complete .NET modular monolith organized into isolated business modules with Domain-Driven Design.
- [Evolutionary Architecture by Example](https://github.com/evolutionary-architecture/evolutionary-architecture-by-example): Walks through evolving a .NET codebase step by step across modular and distributed designs.
- [ASP.NET Core Microservices](https://github.com/aspnetrun/run-aspnetcore-microservices): Combines ASP.NET Web API, RabbitMQ, gRPC, YARP, PostgreSQL, Redis, and Docker in one reference app.

### Java and Kotlin

Open these when structuring Spring Boot monoliths, domain models, or distributed services on the JVM.

- [Spring Petclinic Microservices](https://github.com/spring-petclinic/spring-petclinic-microservices): Splits the Spring Petclinic application into distributed services built with Spring Cloud.
- [Spring Modulith](https://github.com/spring-projects/spring-modulith): Helps teams structure, test, and verify logical application modules inside a Spring Boot monolith.
- [PiggyMetrics](https://github.com/sqshq/piggymetrics): Demonstrates a microservice architecture built with Spring Boot, Spring Cloud, and Docker containers.
- [Library DDD Example](https://github.com/ddd-by-examples/library): Applies strategic Domain-Driven Design analysis and tactical Java patterns to a library lending domain.
- [FTGO Application](https://github.com/microservices-patterns/ftgo-application): Contains the working Java microservice example code written for the book Microservices Patterns.
- [jMolecules](https://github.com/xmolecules/jmolecules): Provides Java annotations and types that make architectural and DDD concepts explicit in code.

### Node and TypeScript

Open these when organizing server-side Node.js and TypeScript codebases beyond a single router file.

- [Backend Best Practices](https://github.com/Sairyss/backend-best-practices): Shares backend design guidelines, architectural conventions, and working examples in TypeScript and Node.js.
- [TypeScript Clean Architecture](https://github.com/pvarentsov/typescript-clean-architecture): Shows a small TypeScript application organized into Clean Architecture layers with separated business logic.
- [White Label DDD App](https://github.com/stemmlerjs/white-label): Demonstrates a Node.js and TypeScript web application structured with Domain-Driven Design principles.
- [Event Sourcing in Node.js](https://github.com/oskardudycz/EventSourcing.NodeJS): Teaches Event Sourcing concepts through step-by-step tutorials and runnable examples in Node.js.

### Python

Open these when designing maintainable Python backends, FastAPI services, and domain-focused web applications.

- [Full Stack FastAPI Template](https://github.com/fastapi/full-stack-fastapi-template): Provides a full-stack starter project combining FastAPI, React, SQLModel, PostgreSQL, and Docker Compose.
- [FastAPI Best Practices](https://github.com/zhanymkanov/fastapi-best-practices): Documents practical project layout, async patterns, and database conventions for FastAPI backends.
- [Architecture Patterns with Python](https://github.com/cosmicpython/book): Contains the book text explaining repository, service layer, and event-driven patterns in Python.

### Go

Open these when laying out Go packages, HTTP services, and clear backend boundaries.

- [Standard Go Project Layout](https://github.com/golang-standards/project-layout): Documents a common directory layout convention for organizing larger Go repositories and packages.
- [Go Clean Template](https://github.com/evrone/go-clean-template): Provides a Clean Architecture project template for structuring Go backend services.
- [Go Backend Clean Architecture](https://github.com/amitshekhariitbhu/go-backend-clean-architecture): Shows a Go backend project using Gin, MongoDB, JWT authentication, tests, and Docker.
- [Wild Workouts Go DDD Example](https://github.com/ThreeDotsLabs/wild-workouts-go-ddd-example): Demonstrates applying DDD, Clean Architecture, and CQRS in Go through practical codebase refactoring.

### Frontend and mobile

Open these when structuring large web frontends or mobile apps on Android, iOS, and Flutter.

- [Bulletproof React](https://github.com/alan2207/bulletproof-react): Explains a feature-based folder structure and architecture for maintaining medium and large React applications.
- [Feature-Sliced Design](https://github.com/feature-sliced/documentation): Defines a layered frontend architecture methodology that splits applications by features and business domains.
- [Frontend Clean Architecture](https://github.com/bespoyasov/frontend-clean-architecture): Builds a React and TypeScript sample app using Clean Architecture in a functional style.
- [Now in Android](https://github.com/android/nowinandroid): Serves as a complete Android reference app written with Kotlin and Jetpack Compose.
- [Android Showcase](https://github.com/igorwojda/android-showcase): Demonstrates an Android app using Kotlin, Coroutines, Jetpack, Clean Architecture, feature modules, and MVVM.
- [Clean Architecture for SwiftUI](https://github.com/nalexn/clean-architecture-swiftui): Shows a SwiftUI sample app covering Clean Architecture, SwiftData persistence, networking, and unit testing.

## Diagrams and decision records

Open these when you need to draw system diagrams from code or record why architectural choices were made.

- [Mermaid](https://github.com/mermaid-js/mermaid): Generates flowcharts, sequence diagrams, and other architecture visuals from plain Markdown-like text.
- [D2](https://github.com/d2lang/d2): Compiles a declarative scripting language into readable software and system architecture diagrams.
- [Diagrams](https://github.com/mingrammer/diagrams): Lets you draw cloud system architecture diagrams directly using Python code.
- [C4-PlantUML](https://github.com/plantuml-stdlib/C4-PlantUML): Combines PlantUML with the C4 model to draw context, container, and component architecture diagrams.
- [GitDiagram](https://github.com/ahmedkhaleel2004/gitdiagram): Turns any GitHub repository into an interactive architecture diagram for exploring its structure.
- [Architecture Decision Records](https://github.com/architecture-decision-record/architecture-decision-record): Collects ADR examples, templates, and documentation explaining how teams record key technical decisions.
- [MADR](https://github.com/adr/madr): Provides a lightweight Markdown template for writing and storing Architectural Decision Records in Git.
- [ADR Tools](https://github.com/npryce/adr-tools): Offers command-line tools for creating and managing Architecture Decision Records in a project.

## Keep the architecture honest

Open these when you want automated tests or linters that fail the build if module dependency rules break.

- [Dependency Cruiser](https://github.com/sverweij/dependency-cruiser): Validates and visualizes module dependency rules across JavaScript and TypeScript codebases.
- [ArchUnit](https://github.com/TNG/ArchUnit): Lets you write plain Java unit tests that check package, layer, and dependency rules.
- [NetArchTest](https://github.com/BenMorris/NetArchTest): Provides a fluent .NET API for enforcing architectural and dependency boundaries inside unit tests.
- [Deptrac](https://github.com/deptrac/deptrac): Analyzes PHP codebases to enforce allowed and forbidden dependencies between architectural layers.

## Learn from failures and scale

Open these when you want to learn how real systems break in production and how engineers keep them reliable.

- [School of SRE](https://github.com/linkedin/school-of-sre): Shares LinkedIn's onboarding curriculum for learning Linux, networking, systems, and site reliability fundamentals.
- [Postmortems](https://github.com/danluu/post-mortems): Collects public outage postmortems so you can study real production failures and their root causes.
- [Engineering Articles Collection](https://github.com/ashishps1/awesome-engineering-articles): Curates engineering blog posts from technology companies explaining how they solve real scaling problems.
- [DevOps Exercises](https://github.com/bregman-arie/devops-exercises): Collects technical questions and exercises covering Linux, SRE, Docker, Kubernetes, networking, and cloud platforms.
- [Scalability Patterns List](https://github.com/binhnguyennus/awesome-scalability): Gathers patterns and resources for building scalable, reliable, and large-scale distributed systems.
- [SRE Resource List](https://github.com/dastergon/awesome-sre): Indexes curated resources covering site reliability engineering and production operations.
