# Product Requirements Document

## Website Login System with Username and Password Validation

## 1. Product Overview

The proposed website will include a simple login system where a user can create a username and password. The system will validate the entered password. If the password entered is **“raji”**, the login details will be stored in the database and the user will be allowed to log in with a success message. If the password is incorrect, the system will display an error message asking the user to try again.

## 2. Objective

The main objective of this project is to create a basic authentication system for a website where user credentials are validated and stored in a database after successful password verification.

## 3. Target Users

The target users of this website are:

* Website administrator
* Registered users
* Students learning basic web development
* Users who need simple login access

## 4. Scope of the Project

This project includes:

* Username input field
* Password input field
* Password validation
* Database storage after successful login
* Login success message
* Error message for wrong password

This project does not include advanced features such as OTP verification, email verification, password reset, or multi-user role management.

## 5. Key Features

### 5.1 Username Creation

The website should allow the user to enter a username.

### 5.2 Password Entry

The website should allow the user to enter a password.

### 5.3 Password Validation

The system should check whether the entered password is equal to **“raji”**.

### 5.4 Database Storage

If the entered password is correct, the username and password details should be stored in the database.

> Security Note: In a real website, the password should not be stored directly. It should be stored in encrypted or hashed form.

### 5.5 Login Success Message

If the correct password is entered, the system should display:

**“Login Successful”**

### 5.6 Wrong Password Message

If an incorrect password is entered, the system should display:

**“Wrong password. Try again.”**

## 6. Functional Requirements

| Requirement ID | Requirement Description                                                                      |
| -------------- | -------------------------------------------------------------------------------------------- |
| FR1            | The system shall provide a username input field.                                             |
| FR2            | The system shall provide a password input field.                                             |
| FR3            | The system shall allow the user to submit login details.                                     |
| FR4            | The system shall check whether the entered password is “raji”.                               |
| FR5            | The system shall store the username and password in the database if the password is correct. |
| FR6            | The system shall display “Login Successful” after successful validation.                     |
| FR7            | The system shall display “Wrong password. Try again.” if the password is incorrect.          |
| FR8            | The system shall not allow login if the password is wrong.                                   |

## 7. Non-Functional Requirements

| Requirement ID | Requirement Description                                                         |
| -------------- | ------------------------------------------------------------------------------- |
| NFR1           | The website should be simple and easy to use.                                   |
| NFR2           | The login validation should happen quickly.                                     |
| NFR3           | The interface should be clean and readable.                                     |
| NFR4           | The system should prevent empty username and password submission.               |
| NFR5           | The system should protect stored login details using secure database practices. |

## 8. User Interface Requirements

The login page should contain:

* Website title
* Username input box
* Password input box
* Login button
* Success message area
* Error message area

## 9. User Flow

1. User opens the website login page.
2. User enters a username.
3. User enters a password.
4. User clicks the login button.
5. The system checks the password.
6. If the password is **“raji”**, the details are stored in the database.
7. The system displays **“Login Successful.”**
8. If the password is wrong, the system displays **“Wrong password. Try again.”**

## 10. Validation Rules

| Field            | Validation Rule              |
| ---------------- | ---------------------------- |
| Username         | Should not be empty          |
| Password         | Should not be empty          |
| Correct Password | Must be “raji”               |
| Wrong Password   | Should display error message |

## 11. Database Requirements

A database table named **users** should be created.

### Table Name: users

| Column Name | Data Type | Description                  |
| ----------- | --------- | ---------------------------- |
| id          | Integer   | Unique user ID               |
| username    | Varchar   | Stores the username          |
| password    | Varchar   | Stores the password          |
| created_at  | Date/Time | Stores account creation time |

## 12. Sample Logic

If password is equal to **“raji”**:

* Store username and password in database
* Display **“Login Successful”**

Else:

* Do not store data
* Display **“Wrong password. Try again.”**

## 13. Success Criteria

The project will be considered successful if:

* The user can enter a username and password.
* The system correctly validates the password.
* The database stores details only when the password is correct.
* The system displays a login success message for the correct password.
* The system displays an error message for the wrong password.

## 14. Future Enhancements

In future versions, the website can include:

* User registration page
* Password encryption
* Forgot password option
* Email verification
* Admin dashboard
* Login history
* Role-based access control
* Logout functionality

## 15. Conclusion

This website login system is a simple authentication-based project designed to demonstrate username and password validation. It allows login only when the correct password **“raji”** is entered and stores the valid user details in the database. The project is suitable for learning basic web development, form validation, and database connectivity.
