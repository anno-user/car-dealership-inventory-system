# PROMPTS.md

This file documents how AI was used throughout the development of this project.

---

## Prompt 1

Help me create a transparent AI-assisted development workflow for this placement project that demonstrates my own work while documenting AI usage appropriately.

### How I used it

Established a workflow where AI acted as a mentor for architecture, code reviews, debugging, and explanations while I implemented and understood the code before integrating it into the project.

---

## Prompt 2

Help me initialize the project repository, folder structure, Git workflow, and documentation for a Django and React full-stack application.

### How I used it

Created the initial project structure, configured Git, added the base documentation files, and established the development workflow before implementing any application features.

---

## Prompt 3

Help me initialize the Django backend project with a clean project structure for a full-stack application.

### How I used it

Created the virtual environment, initialized the Django project, verified the development server, and established the backend foundation before adding any application-specific functionality.

---

## Prompt 4

Why should the Django project package be named `config` instead of using the project name?

### How I used it

Chose `config` as the Django project package to clearly separate framework configuration from application-specific code and follow common Django project conventions.

---

## Prompt 5

Help me configure PostgreSQL with Docker for a Django project and explain how to manage environment variables securely.

### How I used it

Configured PostgreSQL using Docker, created environment variable files, and prepared the Django project for secure configuration management.

---

## Prompt 6

Help me troubleshoot why Docker Compose could not connect to the Docker daemon while setting up PostgreSQL.

### How I used it

Verified that the Docker CLI was installed, identified that the Docker Engine was not running, and confirmed the correct steps to start Docker Desktop before launching the PostgreSQL container.

---

## Prompt 7

Help me troubleshoot Docker Desktop, Docker contexts, and Docker Compose while setting up PostgreSQL for the project.

### How I used it

Verified the Docker Engine was running, reviewed Docker contexts, and validated the Docker Compose setup before configuring the database service.

---

## Prompt 9

Help me configure Django to use PostgreSQL with environment variables and explain how the configuration works.

### How I used it

Configured Django to load database settings from environment variables using `django-environ` and connected the application to the PostgreSQL database.

---

## Prompt 10

Help me configure `django-environ` in `settings.py` and explain how environment variables are loaded.

### How I used it

Configured `django-environ` to load application settings from a `.env` file and understood how Django separates sensitive configuration from source code.

---

## Prompt 11

Help me configure Django to use PostgreSQL and explain each setting instead of simply replacing the configuration.

### How I used it

Configured the Django database settings to use PostgreSQL with environment variables and understood the purpose of each configuration option before applying the changes.

---

## Prompt 12

Help me design a custom Django User model for authentication and explain whether to extend `AbstractUser` or `AbstractBaseUser`.

### How I used it

Designed a custom user model using `AbstractUser` to support email-based authentication and user roles while keeping Django's built-in authentication features. The design discussion helped me understand the trade-offs before implementing the model.

---

## Prompt 13

Help me configure Django to use a custom User model and explain why it must be created before implementing authentication features.

### How I used it

Configured Django to use a custom User model before creating application-specific migrations, ensuring the authentication system was built on the correct foundation from the beginning.

---

## Prompt 14

Help me configure pytest and pytest-django for a Django project and explain why they are preferred for Test-Driven Development.

### How I used it

Configured the testing framework using `pytest` and `pytest-django` before implementing any application features. This established the foundation for following the Red-Green-Refactor workflow throughout the project.

---

## Prompt 15

Help me design the first Test-Driven Development cycle for the user registration endpoint instead of generating the implementation directly.

### How I used it

Planned the first Red-Green-Refactor cycle by defining the expected behavior of the registration endpoint, organizing the test structure, and writing the first failing API test before implementing any registration logic.

---

## Prompt 16

Help me write the first failing API test for user registration using pytest and Django REST Framework's APIClient while following Test-Driven Development.

### How I used it

Created the first failing API test for the registration endpoint before implementing any application logic. This established the initial Red phase of the TDD workflow.

---

## Prompt 17

Help me implement the first Red-Green-Refactor cycle for the registration endpoint using Django REST Framework and pytest.

### How I used it

Started with a failing API test for the registration endpoint, implemented only the minimum code required to satisfy the test, and used the resulting test failures to guide the next implementation steps following the TDD workflow.

---

## Prompt 18

Help me refactor the registration implementation by moving business logic from the API view into a Django REST Framework serializer while preserving the existing behavior.

### How I used it

Refactored the registration flow to keep the API view focused on request handling and delegated user creation responsibilities to a serializer. This improved the separation of concerns without changing the externally observable behavior.

---

## Prompt 19

Help me refactor the registration feature by moving user creation logic from the API view into a Django REST Framework serializer while preserving the existing behavior.

### How I used it

Refactored the registration flow by moving user creation logic into a serializer using the `create()` method and Django's `create_user()` API. This improved separation of concerns while keeping all existing tests passing.

---

## Prompt 20

Help me implement duplicate email validation for user registration using Django REST Framework serializers while following the TDD workflow.

### How I used it

Started by writing a failing test for duplicate email registration. Instead of catching a database exception, I implemented field-level validation in the serializer using `validate_email()`, allowing Django REST Framework to return a proper `400 Bad Request` response.

---

## Prompt 21

Help me implement JWT-based user login in Django REST Framework using Simple JWT while following the Test-Driven Development workflow.

### How I used it

Started with a failing login test, implemented a dedicated login serializer that authenticates the user and generates JWT access and refresh tokens, then kept the API view responsible only for request handling and response generation.

---

## Prompt 22

Help me identify important negative test cases for JWT login using Django REST Framework.

### How I used it

Reviewed common authentication failure scenarios and added tests to verify that login fails with an incorrect password or a non-existent user while returning appropriate validation errors.

---

## Prompt 23

Help me organize the Vehicles application using a scalable Django structure before implementing the business logic.

### How I used it

Created a dedicated application with separate modules for serializers, services, permissions, URLs, and tests to keep the project maintainable as more inventory features are added.

---

## Prompt 24

Help me design the Vehicle model for a car dealership inventory system using Django.

### How I used it

Discussed the required fields, appropriate Django model field types, and category choices before implementing the model and admin configuration.

---

## Prompt 25

Help me implement the vehicle creation endpoint using Django REST Framework while following Test-Driven Development.

### How I used it

Started with a failing test for authenticated vehicle creation, then implemented the minimum API using a ModelSerializer and CreateAPIView. Discussed why generic views were appropriate for CRUD operations.


---

## Prompt 26

Help me refactor the vehicle CRUD API from a CreateAPIView to a ModelViewSet while preserving the existing behavior.

### How I used it

Refactored the vehicle API to use Django REST Framework's ModelViewSet and DefaultRouter to simplify CRUD endpoint management and reduce boilerplate without changing functionality.

---

## Prompt 27

Help me verify the vehicle listing endpoint using Test-Driven Development.

### How I used it

Added a test for the authenticated vehicle listing endpoint to verify that the existing DRF ModelViewSet implementation correctly returns all available vehicles without requiring additional production code.

---

## Prompt 28

Help me implement vehicle filtering in Django REST Framework using django-filter while following Test-Driven Development.

### How I used it

Discussed different approaches for implementing search and selected django-filter to support filtering by make, model, category, and price range with minimal custom code.

---

## Prompt 29

Help me implement admin-only deletion for vehicles using Django REST Framework ViewSets.

### How I used it

Added a failing authorization test, then implemented action-specific permissions using `get_permissions()` so only administrators can delete vehicles while other authenticated users retain access to standard CRUD operations.

---

## Prompt 30

Help me improve the purchase endpoint response so the frontend can immediately reflect inventory changes.

### How I used it

Refactored the purchase endpoint to return the updated vehicle representation instead of a simple success message, making the API easier to consume from the frontend.

---

## Prompt 31

Help me implement the vehicle restock endpoint using a service layer while following Test-Driven Development.

### How I used it

Started with a failing test for vehicle restocking, implemented the business logic in a dedicated service class, reused DRF action-based routing, and validated both administrator authorization and restock quantity.

---

## Prompt 32

Help me implement the vehicle restock endpoint using Django REST Framework while following Test-Driven Development.

### How I used it

Implemented administrator-only vehicle restocking using a dedicated serializer for input validation, a service layer for inventory updates, and comprehensive tests covering successful restocking, unauthorized access, and invalid quantities.

---

## Prompt 33

Help me add OpenAPI documentation to my Django REST Framework project using drf-spectacular.

### How I used it

Configured automatic OpenAPI schema generation and Swagger UI to document and test the backend APIs before starting frontend development.

---

## Prompt 34

Help me implement frontend authentication using React, React Query, Axios, and JWT.

### How I used it

Designed and implemented a feature-based authentication module with React Context, AuthService, protected routes, Axios interceptors, login hooks, and JWT token management while keeping responsibilities separated between hooks, pages, and services.

---

## Prompt 35

Help me design reusable React UI components for my frontend instead of duplicating markup across pages.

### How I used it

Created reusable Button, Input, Card, Spinner, and EmptyState components and refactored the login page to use them as the foundation for the rest of the application.

## Prompt 36

Help me build the React frontend for the vehicle management module that integrates with my Django REST Framework backend.

### How I used it

Implemented vehicle listing, search, create, edit, delete, purchase, and restock features using React Query, Axios, and a feature-based folder structure. This included integrating custom DRF actions and automatic cache invalidation after mutations.

## Prompt 37

Implement a production-style current user flow using a dedicated `/api/auth/me/` endpoint instead of storing user details in local storage.

### How I used it

- Added a protected `GET /api/auth/me/` endpoint to return the authenticated user's profile.
- Created a `useCurrentUser` React Query hook to fetch and cache the current user.
- Displayed the logged-in user's name and role in the navigation bar.
- Implemented role-based UI by showing Restock and Delete actions only to administrators.
- Kept authentication and authorization separate by continuing to use JWT only for authentication while retrieving user profile data from the backend.
- Fixed the logout flow by redirecting users to the login page after clearing authentication tokens.


## Prompt 38

Improve the frontend user experience of the Car Dealership Inventory System by replacing browser dialogs with reusable UI components and implementing consistent user feedback.

### How I used it

- Refactored the vehicle management workflow to use reusable modal components instead of browser dialogs.
- Created a reusable `ConfirmModal` component for delete confirmations.
- Added a dedicated `RestockModal` with form validation for inventory updates.
- Integrated `react-hot-toast` to provide success and error notifications across all vehicle mutations.
- Standardized React Query mutation hooks to invalidate cached vehicle data and display toast notifications on success and failure.
- Improved the dashboard by adding statistics cards, recent vehicles, and quick actions using existing APIs.
- Continued following a feature-based architecture and reusable UI component design.


## Prompt 39

Redesign the authentication module using a reusable feature-based architecture.

### How I used it

- Created a reusable AuthLayout and AuthCard.
- Redesigned the Login page with a modern monochrome UI.
- Added a Register page using shared components.
- Connected the frontend to the Django registration endpoint.
- Improved navigation between Login and Register.
- Continued following reusable component and feature-based architecture.