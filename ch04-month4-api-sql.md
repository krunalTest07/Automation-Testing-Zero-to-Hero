# Month 4: API Testing and SQL

The screen is only the face of an application. Behind it, the front end calls **APIs** on a server, and the server stores data in a **database**. Testing at these layers is faster and more stable than UI testing, and it is asked in almost every automation interview in India ("Selenium + Rest Assured + SQL"). This month ends with **Project 2**, an API framework.

## Week 13: HTTP basics and Postman

**Goal:** understand requests and responses and test APIs by hand in Postman.

### Lesson 13.1: What is an API

An **API** (Application Programming Interface) lets one program talk to another. A **REST API** uses HTTP: the client sends a **request** to a URL (endpoint), the server sends back a **response**.

When you click "Login" on a website, the browser sends something like:

```http
POST https://api.shop.test/v1/login
Content-Type: application/json

{"email": "ravi@test.com", "password": "Test@123"}
```

and receives:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"token": "eyJhbGciOi...", "user": {"id": 42, "name": "Ravi"}}
```

Open Chrome DevTools → **Network** tab → Fetch/XHR while using any website to see real API calls. This is a great habit for testers: you'll see which API failed when the UI shows an error.

### Lesson 13.2: Parts of a request and response

| Part | Example | Meaning |
|---|---|---|
| Method | GET, POST, PUT, PATCH, DELETE | What to do |
| Base URL | `https://restful-booker.herokuapp.com` | Server |
| Endpoint / path | `/booking/5` | Resource |
| Path parameter | `5` in `/booking/5` | Identifies one item |
| Query parameter | `/booking?firstname=Ravi&checkin=2025-01-01` | Filter/search |
| Headers | `Content-Type: application/json`, `Authorization: Bearer <token>` | Extra info |
| Body | JSON | Data sent with POST/PUT/PATCH |
| Status code | 200, 201, 404 | Result type |
| Response body | JSON | Data returned |
| Response time | 230 ms | Performance check |

### Lesson 13.3: HTTP methods (CRUD)

| Method | CRUD | Example | Typical success code |
|---|---|---|---|
| GET | Read | Get booking 5 | 200 |
| POST | Create | Create a booking | 201 (some APIs return 200) |
| PUT | Update (full replace) | Replace all fields of booking 5 | 200 |
| PATCH | Update (partial) | Change only the first name | 200 |
| DELETE | Delete | Delete booking 5 | 204 or 200 |

**Idempotent** methods give the same result if repeated: GET, PUT, DELETE. POST is not (two POSTs create two items). An interview favourite.

### Lesson 13.4: Status codes

| Code | Name | When |
|---|---|---|
| 200 | OK | Successful GET/PUT/PATCH |
| 201 | Created | Successful POST |
| 204 | No Content | Success with empty body (often DELETE) |
| 301/302 | Redirect | Moved |
| 400 | Bad Request | Wrong/missing fields, invalid JSON |
| 401 | Unauthorized | Not logged in, missing/expired token |
| 403 | Forbidden | Logged in but not allowed |
| 404 | Not Found | Wrong id or URL |
| 405 | Method Not Allowed | e.g. DELETE on a read-only endpoint |
| 409 | Conflict | Duplicate (user already exists) |
| 415 | Unsupported Media Type | Wrong Content-Type |
| 422 | Unprocessable Entity | Valid JSON, but values fail validation |
| 429 | Too Many Requests | Rate limit |
| 500 | Internal Server Error | Server bug |
| 502/503/504 | Bad Gateway / Unavailable / Timeout | Server or network down |

### Lesson 13.5: JSON

```json
{
  "id": 101,
  "firstname": "Ravi",
  "isPaid": true,
  "price": 1299.5,
  "tags": ["vip", "repeat"],
  "address": { "city": "Ahmedabad", "pin": "380001" },
  "orders": [ { "orderId": "A1", "amount": 500 }, { "orderId": "A2", "amount": 799.5 } ],
  "coupon": null
}
```

Types: string, number, boolean, null, object `{}`, array `[]`. **JSON path** to read values: `firstname`, `address.city`, `tags[0]`, `orders[1].amount`, `orders.orderId` (all order ids).

### Lesson 13.6: Authentication types

| Type | How it is sent |
|---|---|
| Basic auth | Header `Authorization: Basic base64(user:pass)` |
| Bearer token / JWT | Header `Authorization: Bearer eyJ...` (get it from a login API) |
| API key | Header like `x-api-key: abc123` or query `?api_key=` |
| OAuth 2.0 | Get an access token from an auth server, then use it as Bearer |
| Cookie | `Cookie: token=abc` (restful-booker uses this) |

### Lesson 13.7: Postman

You installed Postman in Week 0 (Step 7). Not done yet? Install it now:

:::os
```windows
winget install --id Postman.Postman -e
```
```mac
brew install --cask postman
```
```ubuntu
sudo snap install postman
```
:::

1. Create a **Collection** "Restful Booker".
2. Create an **Environment** with variable `baseUrl` = `https://restful-booker.herokuapp.com`. Use it as `{{baseUrl}}/booking`.
3. Request **Create Token**: POST `{{baseUrl}}/auth`, Body → raw → JSON: `{"username":"admin","password":"password123"}` (public demo credentials from the API's documentation).
4. In the **Tests** (Scripts → Post-response) tab:

```javascript
pm.test("Status is 200", () => pm.response.to.have.status(200));
const body = pm.response.json();
pm.test("Token exists", () => pm.expect(body.token).to.be.a("string"));
pm.environment.set("token", body.token);          // save for later requests
```

5. Request **Create Booking**: POST `{{baseUrl}}/booking`:

```json
{
  "firstname": "Ravi",
  "lastname": "Kumar",
  "totalprice": 4500,
  "depositpaid": true,
  "bookingdates": { "checkin": "2025-02-01", "checkout": "2025-02-05" },
  "additionalneeds": "Breakfast"
}
```

Tests:

```javascript
pm.test("200 and id returned", () => {
    pm.response.to.have.status(200);
    pm.expect(pm.response.json().bookingid).to.be.a("number");
});
pm.test("Response under 2s", () => pm.expect(pm.response.responseTime).to.be.below(2000));
pm.environment.set("bookingId", pm.response.json().bookingid);
```

6. **Get Booking**: GET `{{baseUrl}}/booking/{{bookingId}}`, assert firstname is Ravi.
7. **Update** (PUT) and **Delete**: add header `Cookie: token={{token}}`.
8. Click the collection → **Run** to run all in order.
9. Export: collection **⋯ → Export** (save as `collection.json`), and environment **⋯ → Export** (save as `env.json`).

**Newman** runs the same collection from the terminal (and later from Jenkins/GitHub Actions). It needs Node.js from Week 0, Step 6. The commands are the same on Windows, Mac and Ubuntu:

```bash
npm install -g newman newman-reporter-htmlextra
newman --version
newman run collection.json -e env.json
newman run collection.json -e env.json -r cli,htmlextra   # also writes an HTML report in ./newman
```

**Request chaining** = using a value from one response (token, id) in the next request. You just did it.

### Week 13 tasks

:::task 13.1
In Postman, build the full Restful Booker collection: auth, create, get, get-all with filter `?firstname=Ravi`, update (PUT), partial update (PATCH), delete, get-after-delete (expect 404).
:::

:::task 13.2
Add at least two tests to every request (status + one body field).
:::

:::task 13.3
Write negative tests: create booking with missing `firstname` (note what the API returns), update without token (expect 403), get booking id 999999 (expect 404).
:::

:::task 13.4
Open any shopping site, watch the Network tab while searching, and write down 3 API calls with their method, URL, status code and one field of the response.
:::

:::solution 13.3 notes
- Missing firstname: restful-booker returns **500**. In a real project that's a bug to report: it should return 400 with a clear message. Finding such behaviour is exactly what testers are paid for.
- PUT without the token: **403 Forbidden**.
- GET /booking/999999: **404 Not Found**.
:::

## Week 14: Rest Assured

**Goal:** automate API tests in Java.

### Lesson 14.1: Setup

New Maven project `api-framework`:

```xml
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>rest-assured</artifactId>
    <version>5.5.0</version>
</dependency>
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>json-schema-validator</artifactId>
    <version>5.5.0</version>
</dependency>
<dependency>
    <groupId>com.fasterxml.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
    <version>2.18.1</version>
</dependency>
<dependency>
    <groupId>org.testng</groupId>
    <artifactId>testng</artifactId>
    <version>7.10.2</version>
</dependency>
```

### Lesson 14.2: given / when / then

Rest Assured uses BDD style:

- **given()**: the setup: base URI, headers, params, body, auth.
- **when()**: the action: get, post, put, patch, delete.
- **then()**: the checks: status code, body, headers, time.

```java
package api;

import io.restassured.response.Response;
import org.testng.Assert;
import org.testng.annotations.Test;

import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;

public class FirstApiTest {

    @Test
    public void getUser() {
        given()
            .baseUri("https://jsonplaceholder.typicode.com")
            .log().uri()
        .when()
            .get("/users/1")
        .then()
            .log().body()
            .statusCode(200)
            .contentType("application/json")
            .body("id", equalTo(1))
            .body("name", equalTo("Leanne Graham"))
            .body("address.city", notNullValue())
            .time(lessThan(3000L));
    }

    @Test
    public void listPostsOfUser() {
        given().baseUri("https://jsonplaceholder.typicode.com")
               .queryParam("userId", 1)
        .when().get("/posts")
        .then().statusCode(200)
               .body("size()", equalTo(10))
               .body("userId", everyItem(equalTo(1)));
    }

    @Test
    public void extractValues() {
        Response res = given().baseUri("https://jsonplaceholder.typicode.com")
                .pathParam("id", 2)
                .when().get("/users/{id}");

        Assert.assertEquals(res.getStatusCode(), 200);
        String email = res.jsonPath().getString("email");
        String city = res.path("address.city");
        System.out.println(email + " " + city + " " + res.getTime() + "ms");
        Assert.assertTrue(email.contains("@"));
    }
}
```

**Hamcrest matchers** you'll use: `equalTo`, `notNullValue`, `hasItem`, `hasItems`, `hasSize`, `containsString`, `greaterThan`, `lessThan`, `everyItem`, `hasKey`, `anyOf`.

### Lesson 14.3: POST, PUT, PATCH, DELETE

```java
@Test
public void createPost() {
    String body = """
        {"title": "Automation", "body": "Learning Rest Assured", "userId": 7}
        """;                                       // Java text block

    int id = given().baseUri("https://jsonplaceholder.typicode.com")
            .contentType("application/json")
            .body(body)
        .when().post("/posts")
        .then().statusCode(201)
            .body("title", equalTo("Automation"))
            .extract().path("id");
    System.out.println("Created id " + id);   // jsonplaceholder fakes it: always 101
}

@Test
public void updateAndDelete() {
    given().baseUri("https://jsonplaceholder.typicode.com").contentType("application/json")
        .body("{\"id\":1,\"title\":\"new\",\"body\":\"b\",\"userId\":1}")
        .when().put("/posts/1").then().statusCode(200).body("title", equalTo("new"));

    given().baseUri("https://jsonplaceholder.typicode.com").contentType("application/json")
        .body("{\"title\":\"patched\"}")
        .when().patch("/posts/1").then().statusCode(200).body("title", equalTo("patched"));

    given().baseUri("https://jsonplaceholder.typicode.com")
        .when().delete("/posts/1").then().statusCode(200);
}
```

### Lesson 14.4: Ways to send a body

1. **String** (above): quick, but messy for big bodies.
2. **Map**: `Map<String,Object> m = new HashMap<>(); m.put("title","x"); given().body(m)`. Jackson converts it.
3. **POJO** (Plain Old Java Object): best for frameworks. Jackson serializes (Java → JSON) and deserializes (JSON → Java).
4. **JSON file**: `given().body(new File("src/test/resources/booking.json"))`.

```java
package models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class Post {
    private Integer id;
    private Integer userId;
    private String title;
    private String body;

    public Post() {}                                   // needed by Jackson
    public Post(Integer userId, String title, String body) {
        this.userId = userId; this.title = title; this.body = body;
    }
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public Integer getUserId() { return userId; }
    public void setUserId(Integer userId) { this.userId = userId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }
}
```

```java
@Test
public void pojoRoundTrip() {
    Post sent = new Post(7, "POJO title", "POJO body");
    Post got = given().baseUri("https://jsonplaceholder.typicode.com")
            .contentType("application/json").body(sent)
        .when().post("/posts")
        .then().statusCode(201)
        .extract().as(Post.class);                  // deserialize

    Assert.assertEquals(got.getTitle(), sent.getTitle());
    Assert.assertNotNull(got.getId());
}
```

(Lombok's `@Data` can generate the getters and setters to save typing; many companies use it.)

### Lesson 14.5: Headers, auth, and specs

```java
given().header("Authorization", "Bearer " + token)
given().auth().basic("user", "pass")
given().auth().oauth2(token)
given().cookie("token", token)

// reuse common setup with specifications
RequestSpecification req = new RequestSpecBuilder()
        .setBaseUri("https://restful-booker.herokuapp.com")
        .setContentType(ContentType.JSON)
        .addHeader("Accept", "application/json")
        .addFilter(new RequestLoggingFilter())
        .addFilter(new ResponseLoggingFilter())
        .build();

ResponseSpecification ok = new ResponseSpecBuilder()
        .expectStatusCode(200)
        .expectResponseTime(lessThan(5000L))
        .build();

given().spec(req).when().get("/booking/1").then().spec(ok);
```

### Lesson 14.6: JSON schema validation

Checks the **structure** of the response (fields, types, required) rather than the values. Save `src/test/resources/schemas/user.json`:

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["id", "name", "email", "address"],
  "properties": {
    "id": { "type": "integer" },
    "name": { "type": "string" },
    "email": { "type": "string" },
    "address": {
      "type": "object",
      "required": ["city"],
      "properties": { "city": { "type": "string" } }
    }
  }
}
```

```java
import static io.restassured.module.jsv.JsonSchemaValidator.matchesJsonSchemaInClasspath;

given().baseUri("https://jsonplaceholder.typicode.com")
    .when().get("/users/1")
    .then().body(matchesJsonSchemaInClasspath("schemas/user.json"));
```

### Week 14 tasks (jsonplaceholder)

:::task 14.1
GET /users: verify 10 users, every user has an email containing "@", and the list of names contains "Clementine Bauch".
:::

:::task 14.2
GET /comments?postId=1: verify all `postId` values are 1 and there are 5 comments.
:::

:::task 14.3
POST a new todo using a POJO `Todo(userId, title, completed)` and verify 201 and the title.
:::

:::task 14.4
Validate the schema of GET /posts/1.
:::

:::task 14.5
GET /users/1, extract the `company.name` and print it. Then GET /posts?userId=1 and verify the count is 10.
:::

### Week 14 solutions

:::solution 14.1, 14.2, 14.5
```java
@Test
public void allUsers() {
    given().baseUri("https://jsonplaceholder.typicode.com")
    .when().get("/users")
    .then().statusCode(200)
        .body("size()", equalTo(10))
        .body("email", everyItem(containsString("@")))
        .body("name", hasItem("Clementine Bauch"));
}

@Test
public void commentsOfPost1() {
    given().baseUri("https://jsonplaceholder.typicode.com").queryParam("postId", 1)
    .when().get("/comments")
    .then().statusCode(200)
        .body("postId", everyItem(equalTo(1)))
        .body("$", hasSize(5));
}

@Test
public void chain() {
    String company = given().baseUri("https://jsonplaceholder.typicode.com")
        .when().get("/users/1").then().statusCode(200)
        .extract().path("company.name");
    System.out.println("Company: " + company);

    int count = given().baseUri("https://jsonplaceholder.typicode.com").queryParam("userId", 1)
        .when().get("/posts").then().extract().jsonPath().getList("$").size();
    Assert.assertEquals(count, 10);
}
```
:::

:::solution 14.3
```java
@JsonIgnoreProperties(ignoreUnknown = true)
public class Todo {
    public Integer id;
    public Integer userId;
    public String title;
    public Boolean completed;
    public Todo() {}
    public Todo(Integer userId, String title, Boolean completed) {
        this.userId = userId; this.title = title; this.completed = completed;
    }
}

@Test
public void createTodo() {
    Todo t = given().baseUri("https://jsonplaceholder.typicode.com")
            .contentType("application/json")
            .body(new Todo(3, "Learn Rest Assured", false))
        .when().post("/todos")
        .then().statusCode(201).extract().as(Todo.class);
    Assert.assertEquals(t.title, "Learn Rest Assured");
}
```
Public fields work with Jackson too; getters/setters are the cleaner style.
:::

## Week 15: Project 2: Restful Booker API framework

**Goal:** a structured API framework with POJOs, specs, token handling and end-to-end CRUD tests.

### Structure

```text
booker-api-framework/
├── pom.xml
├── testng.xml
└── src/test/
    ├── java/
    │   ├── config/Spec.java
    │   ├── models/Booking.java, BookingDates.java, BookingResponse.java
    │   ├── services/AuthService.java, BookingService.java
    │   ├── data/BookingFactory.java
    │   └── tests/BookingCrudTest.java, BookingNegativeTest.java
    └── resources/schemas/booking.json
```

### config/Spec.java

```java
package config;

import io.restassured.builder.RequestSpecBuilder;
import io.restassured.filter.log.*;
import io.restassured.http.ContentType;
import io.restassured.specification.RequestSpecification;

public final class Spec {
    private Spec() {}

    public static RequestSpecification base() {
        return new RequestSpecBuilder()
                .setBaseUri(System.getProperty("baseUrl", "https://restful-booker.herokuapp.com"))
                .setContentType(ContentType.JSON)
                .setAccept(ContentType.JSON)
                .addFilter(new RequestLoggingFilter(LogDetail.METHOD))
                .addFilter(new ResponseLoggingFilter(LogDetail.STATUS))
                .build();
    }
}
```

### models

```java
package models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class BookingDates {
    private String checkin;
    private String checkout;
    public BookingDates() {}
    public BookingDates(String checkin, String checkout) { this.checkin = checkin; this.checkout = checkout; }
    public String getCheckin() { return checkin; }
    public void setCheckin(String v) { checkin = v; }
    public String getCheckout() { return checkout; }
    public void setCheckout(String v) { checkout = v; }
}
```

```java
package models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class Booking {
    private String firstname;
    private String lastname;
    private Integer totalprice;
    private Boolean depositpaid;
    private BookingDates bookingdates;
    private String additionalneeds;

    public Booking() {}
    public Booking(String f, String l, int price, boolean paid, BookingDates d, String needs) {
        firstname = f; lastname = l; totalprice = price; depositpaid = paid; bookingdates = d; additionalneeds = needs;
    }
    public String getFirstname() { return firstname; }
    public void setFirstname(String v) { firstname = v; }
    public String getLastname() { return lastname; }
    public void setLastname(String v) { lastname = v; }
    public Integer getTotalprice() { return totalprice; }
    public void setTotalprice(Integer v) { totalprice = v; }
    public Boolean getDepositpaid() { return depositpaid; }
    public void setDepositpaid(Boolean v) { depositpaid = v; }
    public BookingDates getBookingdates() { return bookingdates; }
    public void setBookingdates(BookingDates v) { bookingdates = v; }
    public String getAdditionalneeds() { return additionalneeds; }
    public void setAdditionalneeds(String v) { additionalneeds = v; }
}
```

```java
package models;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public class BookingResponse {
    private Integer bookingid;
    private Booking booking;
    public Integer getBookingid() { return bookingid; }
    public void setBookingid(Integer v) { bookingid = v; }
    public Booking getBooking() { return booking; }
    public void setBooking(Booking v) { booking = v; }
}
```

### data/BookingFactory.java

Unique, realistic test data each run avoids clashes between parallel tests.

```java
package data;

import models.*;
import java.time.LocalDate;
import java.util.concurrent.ThreadLocalRandom;

public final class BookingFactory {
    private static final String[] FIRST = {"Ravi", "Priya", "Amit", "Sneha", "Karan", "Neha"};
    private static final String[] LAST = {"Shah", "Patel", "Iyer", "Singh", "Reddy", "Das"};

    private BookingFactory() {}

    public static Booking random() {
        ThreadLocalRandom r = ThreadLocalRandom.current();
        LocalDate in = LocalDate.now().plusDays(r.nextInt(5, 60));
        return new Booking(
                FIRST[r.nextInt(FIRST.length)],
                LAST[r.nextInt(LAST.length)],
                r.nextInt(1000, 20000),
                r.nextBoolean(),
                new BookingDates(in.toString(), in.plusDays(r.nextInt(1, 7)).toString()),
                "Breakfast");
    }
}
```

### services

The test should say *what* happens; the service class knows *how* to call the API.

```java
package services;

import config.Spec;
import static io.restassured.RestAssured.given;

public final class AuthService {
    private static String token;

    private AuthService() {}

    public static synchronized String token() {
        if (token == null) {
            token = given().spec(Spec.base())
                    .body("{\"username\":\"admin\",\"password\":\"password123\"}")
                    .when().post("/auth")
                    .then().statusCode(200)
                    .extract().path("token");
        }
        return token;
    }
}
```

```java
package services;

import config.Spec;
import io.restassured.response.Response;
import models.Booking;
import static io.restassured.RestAssured.given;

public final class BookingService {
    private BookingService() {}

    public static Response create(Booking b) {
        return given().spec(Spec.base()).body(b).when().post("/booking");
    }

    public static Response get(int id) {
        return given().spec(Spec.base()).pathParam("id", id).when().get("/booking/{id}");
    }

    public static Response searchByName(String first, String last) {
        return given().spec(Spec.base()).queryParam("firstname", first).queryParam("lastname", last)
                .when().get("/booking");
    }

    public static Response update(int id, Booking b, String token) {
        return given().spec(Spec.base()).cookie("token", token).pathParam("id", id)
                .body(b).when().put("/booking/{id}");
    }

    public static Response patch(int id, String jsonPart, String token) {
        return given().spec(Spec.base()).cookie("token", token).pathParam("id", id)
                .body(jsonPart).when().patch("/booking/{id}");
    }

    public static Response delete(int id, String token) {
        return given().spec(Spec.base()).cookie("token", token).pathParam("id", id)
                .when().delete("/booking/{id}");
    }
}
```

### tests/BookingCrudTest.java

```java
package tests;

import data.BookingFactory;
import io.restassured.response.Response;
import models.*;
import org.testng.Assert;
import org.testng.annotations.Test;
import services.*;

import static io.restassured.module.jsv.JsonSchemaValidator.matchesJsonSchemaInClasspath;
import static org.hamcrest.Matchers.*;

public class BookingCrudTest {

    @Test(groups = "smoke")
    public void createAndReadBooking() {
        Booking sent = BookingFactory.random();
        BookingResponse created = BookingService.create(sent)
                .then().statusCode(200).extract().as(BookingResponse.class);
        Assert.assertNotNull(created.getBookingid());
        Assert.assertEquals(created.getBooking().getFirstname(), sent.getFirstname());

        Booking read = BookingService.get(created.getBookingid())
                .then().statusCode(200)
                .body(matchesJsonSchemaInClasspath("schemas/booking.json"))
                .extract().as(Booking.class);
        Assert.assertEquals(read.getTotalprice(), sent.getTotalprice());
        Assert.assertEquals(read.getBookingdates().getCheckin(), sent.getBookingdates().getCheckin());
    }

    @Test(groups = "regression")
    public void searchFindsBooking() {
        Booking b = BookingFactory.random();
        int id = BookingService.create(b).then().statusCode(200).extract().path("bookingid");
        BookingService.searchByName(b.getFirstname(), b.getLastname())
                .then().statusCode(200).body("bookingid", hasItem(id));
    }

    @Test(groups = "regression")
    public void fullUpdate() {
        int id = BookingService.create(BookingFactory.random()).then().extract().path("bookingid");
        Booking changed = BookingFactory.random();
        changed.setAdditionalneeds("Airport pickup");
        BookingService.update(id, changed, AuthService.token())
                .then().statusCode(200)
                .body("additionalneeds", equalTo("Airport pickup"))
                .body("firstname", equalTo(changed.getFirstname()));
    }

    @Test(groups = "regression")
    public void partialUpdate() {
        int id = BookingService.create(BookingFactory.random()).then().extract().path("bookingid");
        BookingService.patch(id, "{\"firstname\":\"Updated\"}", AuthService.token())
                .then().statusCode(200).body("firstname", equalTo("Updated"));
    }

    @Test(groups = "regression")
    public void deleteBooking() {
        int id = BookingService.create(BookingFactory.random()).then().extract().path("bookingid");
        Response del = BookingService.delete(id, AuthService.token());
        Assert.assertEquals(del.getStatusCode(), 201);     // this API returns 201 for delete
        BookingService.get(id).then().statusCode(404);
    }
}
```

### tests/BookingNegativeTest.java

```java
package tests;

import data.BookingFactory;
import org.testng.annotations.Test;
import services.BookingService;

public class BookingNegativeTest {

    @Test
    public void updateWithoutTokenIsForbidden() {
        int id = BookingService.create(BookingFactory.random()).then().extract().path("bookingid");
        BookingService.update(id, BookingFactory.random(), "invalid-token").then().statusCode(403);
    }

    @Test
    public void unknownIdReturns404() {
        BookingService.get(99999999).then().statusCode(404);
    }

    @Test
    public void deleteWithoutTokenIsForbidden() {
        int id = BookingService.create(BookingFactory.random()).then().extract().path("bookingid");
        BookingService.delete(id, "").then().statusCode(403);
    }
}
```

### schemas/booking.json

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["firstname", "lastname", "totalprice", "depositpaid", "bookingdates"],
  "properties": {
    "firstname": { "type": "string" },
    "lastname": { "type": "string" },
    "totalprice": { "type": "integer" },
    "depositpaid": { "type": "boolean" },
    "bookingdates": {
      "type": "object",
      "required": ["checkin", "checkout"],
      "properties": {
        "checkin": { "type": "string" },
        "checkout": { "type": "string" }
      }
    },
    "additionalneeds": { "type": "string" }
  }
}
```

> **Shared demo server:** restful-booker is public and reset regularly, and other people use it too. Occasional failures from the server itself are normal; re-run before you debug.

### Week 15 tasks

:::task 15.1
Build the framework above and run it with `mvn clean test`.
:::

:::task 15.2
Add the Extent listener from Project 1 so API tests also produce an HTML report (log the request and response bodies into the report).
:::

:::task 15.3
Add a DataProvider test that creates 5 bookings with different prices and verifies each.
:::

:::task 15.4
Add a test for the `/ping` health check (expect 201).
:::

:::task 15.5
Push to GitHub with a README.
:::

## Week 16: SQL for testers and database validation

**Goal:** query databases to check that the app saved the right data.

### Lesson 16.1: Practice setup

Install **MySQL Community Server** (the database) + **MySQL Workbench** (a window to type queries). No time to install? Practise online at db-fiddle.com (choose MySQL 8) and skip to the practice data.

:::os
```windows
winget install --id Oracle.MySQL -e
winget install --id Oracle.MySQLWorkbench -e
# If winget's MySQL fails: download "MySQL Installer for Windows" from dev.mysql.com/downloads/installer,
# choose "Custom" → MySQL Server 8 + MySQL Workbench → set a root password when asked.
```
```mac
brew install mysql
brew services start mysql          # start now and at every login
mysql_secure_installation          # set the root password, answer Y to the rest
brew install --cask mysqlworkbench
```
```ubuntu
sudo apt install -y mysql-server
sudo systemctl enable --now mysql  # start now and at every boot
sudo snap install mysql-workbench-community
```
:::

**Create a practice database and user (all computers).** Open the MySQL prompt: `mysql -u root -p` (Ubuntu: `sudo mysql`), then:

```sql
CREATE DATABASE practice;
CREATE USER 'tester'@'localhost' IDENTIFIED BY 'Tester@123';
GRANT ALL PRIVILEGES ON practice.* TO 'tester'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Connect Workbench:** open MySQL Workbench → **+** next to "MySQL Connections" → Connection name `practice`, Hostname `127.0.0.1`, Port `3306`, Username `tester` → **Test Connection** → type `Tester@123` → OK. Double-click the connection, then run `USE practice;` before the queries below. Java tests (JDBC) will use the same details: `jdbc:mysql://localhost:3306/practice`, user `tester`.

Create this practice data:

```sql
CREATE TABLE customers (
  id INT PRIMARY KEY,
  name VARCHAR(50),
  city VARCHAR(30),
  joined DATE
);

CREATE TABLE orders (
  order_id INT PRIMARY KEY,
  customer_id INT,
  amount DECIMAL(10,2),
  status VARCHAR(20),
  order_date DATE,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

CREATE TABLE employees (
  id INT PRIMARY KEY,
  name VARCHAR(50),
  dept VARCHAR(30),
  salary INT,
  manager_id INT
);

INSERT INTO customers VALUES
 (1,'Ravi','Ahmedabad','2024-01-10'),(2,'Priya','Pune','2024-02-15'),
 (3,'Amit','Mumbai','2024-03-01'),(4,'Sneha','Pune','2024-04-20'),
 (5,'Karan','Delhi','2024-05-05');

INSERT INTO orders VALUES
 (101,1,1299.00,'DELIVERED','2024-06-01'),(102,1,499.00,'CANCELLED','2024-06-03'),
 (103,2,2599.00,'DELIVERED','2024-06-04'),(104,3,899.00,'PENDING','2024-06-05'),
 (105,2,150.00,'DELIVERED','2024-06-07'),(106,4,3999.00,'SHIPPED','2024-06-08');

INSERT INTO employees VALUES
 (1,'Anil','QA',90000,NULL),(2,'Meera','QA',65000,1),(3,'Rohit','Dev',120000,NULL),
 (4,'Divya','Dev',95000,3),(5,'Suresh','QA',65000,1),(6,'Tina','HR',50000,NULL);
```

### Lesson 16.2: Core queries

```sql
SELECT * FROM customers;
SELECT name, city FROM customers WHERE city = 'Pune';
SELECT * FROM orders WHERE amount > 1000 AND status = 'DELIVERED';
SELECT * FROM customers WHERE name LIKE 'P%';           -- starts with P
SELECT * FROM orders WHERE status IN ('PENDING','SHIPPED');
SELECT * FROM orders WHERE amount BETWEEN 500 AND 2000;
SELECT * FROM employees WHERE manager_id IS NULL;
SELECT * FROM orders ORDER BY amount DESC;
SELECT * FROM orders ORDER BY amount DESC LIMIT 3;       -- top 3 (MySQL)
SELECT DISTINCT city FROM customers;
```

### Lesson 16.3: Aggregates, GROUP BY, HAVING

```sql
SELECT COUNT(*) FROM orders;
SELECT SUM(amount), AVG(amount), MIN(amount), MAX(amount) FROM orders;

SELECT status, COUNT(*) AS total FROM orders GROUP BY status;

SELECT customer_id, SUM(amount) AS spent
FROM orders
GROUP BY customer_id
HAVING SUM(amount) > 2000;          -- HAVING filters groups, WHERE filters rows
```

**Order of a query:** `SELECT … FROM … JOIN … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT`.

### Lesson 16.4: JOINs

| Join | Returns |
|---|---|
| INNER JOIN | Only rows that match in both tables |
| LEFT JOIN | All rows from left table + matches (NULL if none) |
| RIGHT JOIN | All rows from right table + matches |
| FULL OUTER JOIN | All rows from both (MySQL needs UNION of left and right) |
| SELF JOIN | A table joined with itself (employee and manager) |

```sql
-- customers with their orders
SELECT c.name, o.order_id, o.amount
FROM customers c
INNER JOIN orders o ON c.id = o.customer_id;

-- customers who never ordered (Karan)
SELECT c.name
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
WHERE o.order_id IS NULL;

-- employee with manager name
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.id;
```

### Lesson 16.5: Changing data (in test environments only)

```sql
UPDATE orders SET status = 'DELIVERED' WHERE order_id = 104;
DELETE FROM orders WHERE status = 'CANCELLED';
```

:::warn Always WHERE
`UPDATE` or `DELETE` without `WHERE` changes **every** row. Never run them on production. Testers usually have read-only access, which is good.
:::

**DELETE vs TRUNCATE vs DROP:** DELETE removes chosen rows (can roll back); TRUNCATE removes all rows quickly, keeps the table; DROP removes the table itself.

### Lesson 16.6: The SQL questions every interview asks

```sql
-- 1. Second highest salary
SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);

-- 2. Nth highest salary (here N = 3) with window function
SELECT DISTINCT salary FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees
) t WHERE rnk = 3;

-- 3. Duplicate salaries
SELECT salary, COUNT(*) FROM employees GROUP BY salary HAVING COUNT(*) > 1;

-- 4. Highest salary in each department
SELECT dept, MAX(salary) FROM employees GROUP BY dept;

-- 5. Employees earning more than their department average
SELECT e.name, e.salary, e.dept FROM employees e
WHERE e.salary > (SELECT AVG(salary) FROM employees x WHERE x.dept = e.dept);

-- 6. Count of customers per city, most first
SELECT city, COUNT(*) c FROM customers GROUP BY city ORDER BY c DESC;

-- 7. Customer who spent the most
SELECT c.name, SUM(o.amount) total
FROM customers c JOIN orders o ON c.id = o.customer_id
GROUP BY c.name ORDER BY total DESC LIMIT 1;

-- 8. Delete duplicates keeping lowest id (MySQL)
DELETE e1 FROM employees e1
JOIN employees e2 ON e1.name = e2.name AND e1.id > e2.id;
```

**Keys:** **Primary key** uniquely identifies a row (not null, unique). **Foreign key** links to a primary key in another table. **Unique key** is unique but allows one null. **Index** speeds up searches.

### Lesson 16.7: JDBC: checking the database from a test

A typical test: place an order through the UI or API, then confirm the row exists in the database with the right status.

```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <version>9.1.0</version>
</dependency>
```

```java
package utils;

import java.sql.*;
import java.util.*;

public final class DbUtil {
    private DbUtil() {}

    public static List<Map<String, Object>> query(String sql, Object... params) {
        String url = System.getProperty("db.url", "jdbc:mysql://localhost:3306/shop");
        String user = System.getProperty("db.user", "qa_reader");
        String pass = System.getProperty("db.pass", "");
        try (Connection con = DriverManager.getConnection(url, user, pass);
             PreparedStatement ps = con.prepareStatement(sql)) {
            for (int i = 0; i < params.length; i++) ps.setObject(i + 1, params[i]);
            try (ResultSet rs = ps.executeQuery()) {
                List<Map<String, Object>> rows = new ArrayList<>();
                ResultSetMetaData md = rs.getMetaData();
                while (rs.next()) {
                    Map<String, Object> row = new LinkedHashMap<>();
                    for (int c = 1; c <= md.getColumnCount(); c++) row.put(md.getColumnLabel(c), rs.getObject(c));
                    rows.add(row);
                }
                return rows;
            }
        } catch (SQLException e) {
            throw new RuntimeException("DB query failed: " + sql, e);
        }
    }
}
```

```java
@Test
public void orderSavedInDb() {
    int orderId = 104;   // in a real test this comes from the UI/API response
    List<Map<String, Object>> rows = DbUtil.query("SELECT status, amount FROM orders WHERE order_id = ?", orderId);
    Assert.assertEquals(rows.size(), 1);
    Assert.assertEquals(rows.get(0).get("status"), "PENDING");
}
```

Use `PreparedStatement` with `?` placeholders, never string concatenation: it prevents SQL injection and handles quotes. Pass passwords with `-Ddb.pass=...` or environment variables; never commit them to Git.

### Week 16 tasks

:::task 16.1
Write queries: (a) total amount of DELIVERED orders; (b) number of orders per customer name, including customers with 0 orders; (c) the latest order of each customer; (d) cities with more than one customer; (e) QA employees sorted by salary, highest first.
:::

:::task 16.2
Find employees whose salary equals someone else's salary (show both names).
:::

:::task 16.3
Connect to your local MySQL with DbUtil and print all PENDING orders.
:::

### Week 16 solutions

:::solution 16.1 and 16.2
```sql
-- (a)
SELECT SUM(amount) FROM orders WHERE status = 'DELIVERED';          -- 4048.00

-- (b)
SELECT c.name, COUNT(o.order_id) AS orders
FROM customers c LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.name;

-- (c)
SELECT o.* FROM orders o
WHERE o.order_date = (SELECT MAX(order_date) FROM orders x WHERE x.customer_id = o.customer_id);

-- (d)
SELECT city FROM customers GROUP BY city HAVING COUNT(*) > 1;        -- Pune

-- (e)
SELECT name, salary FROM employees WHERE dept = 'QA' ORDER BY salary DESC;

-- 16.2
SELECT a.name, b.name, a.salary
FROM employees a JOIN employees b ON a.salary = b.salary AND a.id < b.id;   -- Meera, Suresh
```
:::

### Month 4 interview check

1. What is an API? REST vs SOAP? (REST: lightweight, JSON, HTTP methods; SOAP: XML, strict contract via WSDL.)
2. PUT vs PATCH vs POST. Which methods are idempotent?
3. 401 vs 403; 400 vs 422; what does 201 mean?
4. What do you validate in an API test? (Status, body values, schema, headers, response time, error messages, DB state, negative cases, auth.)
5. Explain given/when/then. How do you extract a value from a response?
6. What is serialization and deserialization? POJO?
7. How do you handle authentication/token in Rest Assured?
8. Path param vs query param.
9. What is JSON schema validation?
10. RequestSpecification and ResponseSpecification: why?
11. How do you chain requests? (Extract id/token and pass to the next call.)
12. Postman: environment vs global variables; pre-request scripts; Newman.
13. SQL: second highest salary, duplicates, joins (draw them), GROUP BY vs HAVING, DELETE vs TRUNCATE vs DROP.
14. How do you validate data in the DB after a UI action?
