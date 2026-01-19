# Invoice System (Learning Project)

## Services
- MySQL: port 3306
- Java Spring Boot: port 8080
- Python FastAPI: port 8000
- React: port 3000

## Architecture
React → Java → Python
Java → MySQL

# Invoice Management System

A full-stack invoice management system built as a learning project.

## Tech Stack
- Frontend: React
- Backend: Java Spring Boot
- Calculation Service: Python (FastAPI)
- Database: MySQL

## Architecture
React → Spring Boot → MySQL  
Spring Boot → Python (for invoice calculations)

## Features
- Create invoices
- Update invoices
- Delete invoices
- View invoice list
- Server-side calculation (subtotal, tax, total)
- React portals for modal-based UI

## Notes
PDF export was intentionally excluded to keep the project focused on core application logic and service communication. <br>
1st import the sql file into a schema invoice_app the table name should be invoices, there is a sql file which has invoices table structure <br>
then 1st run the python services by command "uvicorn main:app --reload --port 8000" <br>
2nd run java springboot application <br>
3rd run the react to get the output <br>
