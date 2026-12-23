use rocket::serde::json::Json;
use rocket::State;
use rusqlite::{Connection, params};
use std::sync::Mutex;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
struct Customer {
    id: Option<i32>,
    company_name: String,
    contact_name: Option<String>,
    email: Option<String>,
    phone: Option<String>,
    address: Option<String>,
    city: Option<String>,
    country: Option<String>,
}

struct Db(Mutex<Connection>);

struct Cors;

#[rocket::async_trait]
impl rocket::fairing::Fairing for Cors {
    fn info(&self) -> rocket::fairing::Info {
        rocket::fairing::Info {
            name: "CORS",
            kind: rocket::fairing::Kind::Response,
        }
    }

    async fn on_response<'r>(&self, _request: &'r rocket::Request<'_>, response: &mut rocket::Response<'r>) {
        response.set_header(rocket::http::Header::new("Access-Control-Allow-Origin", "*"));
        response.set_header(rocket::http::Header::new("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS"));
        response.set_header(rocket::http::Header::new("Access-Control-Allow-Headers", "Content-Type"));
    }
}

fn init_database(conn: &Connection) -> rusqlite::Result<()> {
    conn.execute(
        "CREATE TABLE IF NOT EXISTS customers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            company_name TEXT NOT NULL,
            contact_name TEXT,
            email TEXT,
            phone TEXT,
            address TEXT,
            city TEXT,
            country TEXT,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )",
        [],
    )?;

    let count: i32 = conn.query_row("SELECT COUNT(*) FROM customers", [], |row| row.get(0))?;
    if count == 0 {
        let seed = vec![
            ("Acme Corp", "John Doe", "john@acme.com", "555-0101", "123 Main St", "New York", "USA"),
            ("Globex", "Jane Smith", "jane@globex.com", "555-0202", "456 Oak Ave", "London", "UK"),
            ("Soylent", "Bob Wilson", "bob@soylent.com", "555-0303", "789 Pine Rd", "Tokyo", "Japan"),
            ("Umbrella", "Alice Reyes", "alice@umbrella.com", "555-0404", "202 Elm Blvd", "Madrid", "Spain"),
            ("Stark", "Tony Stark", "tony@stark.com", "555-0505", "303 5th Ave", "New York", "USA"),
        ];
        for (cn, ct, em, ph, ad, ci, co) in seed {
            conn.execute(
                "INSERT INTO customers (company_name, contact_name, email, phone, address, city, country) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
                params![cn, ct, em, ph, ad, ci, co],
            )?;
        }
    }
    Ok(())
}

#[rocket::get("/customers")]
async fn list_customers(db: &State<Db>) -> Result<Json<Vec<Customer>>, rocket::response::status::Custom<String>> {
    let conn = db.0.lock().map_err(|e| {
        rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
    })?;

    let mut stmt = conn.prepare("SELECT id, company_name, contact_name, email, phone, address, city, country FROM customers ORDER BY id")
        .map_err(|e| {
            rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
        })?;

    let customers: Vec<Customer> = stmt.query_map([], |row| {
        Ok(Customer {
            id: row.get(0)?,
            company_name: row.get(1)?,
            contact_name: row.get(2)?,
            email: row.get(3)?,
            phone: row.get(4)?,
            address: row.get(5)?,
            city: row.get(6)?,
            country: row.get(7)?,
        })
    }).map_err(|e| {
        rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
    })?
    .filter_map(|r| r.ok())
    .collect();

    Ok(Json(customers))
}

#[rocket::get("/customers/<id>")]
async fn get_customer(
    id: i32,
    db: &State<Db>,
) -> Result<Json<Customer>, rocket::response::status::Custom<String>> {
    let conn = db.0.lock().map_err(|e| {
        rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
    })?;

    let customer = conn.query_row(
        "SELECT id, company_name, contact_name, email, phone, address, city, country FROM customers WHERE id = ?1",
        params![id],
        |row| {
            Ok(Customer {
                id: row.get(0)?,
                company_name: row.get(1)?,
                contact_name: row.get(2)?,
                email: row.get(3)?,
                phone: row.get(4)?,
                address: row.get(5)?,
                city: row.get(6)?,
                country: row.get(7)?,
            })
        },
    ).map_err(|e| {
        rocket::response::status::Custom(rocket::http::Status::NotFound, e.to_string())
    })?;

    Ok(Json(customer))
}

#[rocket::post("/customers", data = "<customer>")]
async fn create_customer(
    customer: Json<Customer>,
    db: &State<Db>,
) -> Result<Json<Customer>, rocket::response::status::Custom<String>> {
    let conn = db.0.lock().map_err(|e| {
        rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
    })?;

    conn.execute(
        "INSERT INTO customers (company_name, contact_name, email, phone, address, city, country) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
        params![
            customer.company_name,
            customer.contact_name,
            customer.email,
            customer.phone,
            customer.address,
            customer.city,
            customer.country,
        ],
    ).map_err(|e| {
        rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
    })?;

    let id = conn.last_insert_rowid() as i32;

    Ok(Json(Customer {
        id: Some(id),
        company_name: customer.company_name.clone(),
        contact_name: customer.contact_name.clone(),
        email: customer.email.clone(),
        phone: customer.phone.clone(),
        address: customer.address.clone(),
        city: customer.city.clone(),
        country: customer.country.clone(),
    }))
}

#[rocket::put("/customers/<id>", data = "<customer>")]
async fn update_customer(
    id: i32,
    customer: Json<Customer>,
    db: &State<Db>,
) -> Result<Json<Customer>, rocket::response::status::Custom<String>> {
    let conn = db.0.lock().map_err(|e| {
        rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
    })?;

    let rows = conn.execute(
        "UPDATE customers SET company_name = ?1, contact_name = ?2, email = ?3, phone = ?4, address = ?5, city = ?6, country = ?7 WHERE id = ?8",
        params![
            customer.company_name,
            customer.contact_name,
            customer.email,
            customer.phone,
            customer.address,
            customer.city,
            customer.country,
            id,
        ],
    ).map_err(|e| {
        rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
    })?;

    if rows == 0 {
        return Err(rocket::response::status::Custom(
            rocket::http::Status::NotFound,
            "Customer not found".to_string(),
        ));
    }

    Ok(Json(Customer {
        id: Some(id),
        company_name: customer.company_name.clone(),
        contact_name: customer.contact_name.clone(),
        email: customer.email.clone(),
        phone: customer.phone.clone(),
        address: customer.address.clone(),
        city: customer.city.clone(),
        country: customer.country.clone(),
    }))
}

#[rocket::delete("/customers/<id>")]
async fn delete_customer(
    id: i32,
    db: &State<Db>,
) -> Result<(), rocket::response::status::Custom<String>> {
    let conn = db.0.lock().map_err(|e| {
        rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
    })?;

    let rows = conn.execute("DELETE FROM customers WHERE id = ?1", params![id])
        .map_err(|e| {
            rocket::response::status::Custom(rocket::http::Status::InternalServerError, e.to_string())
        })?;

    if rows == 0 {
        return Err(rocket::response::status::Custom(
            rocket::http::Status::NotFound,
            "Customer not found".to_string(),
        ));
    }

    Ok(())
}

#[rocket::options("/<_..>")]
async fn preflight() -> &'static str {
    ""
}

#[rocket::main]
async fn main() -> Result<(), rocket::Error> {
    let conn = Connection::open("northwind.db").expect("No se pudo abrir northwind.db");
    init_database(&conn).expect("No se pudo inicializar la base de datos");
    drop(conn);

    let db = Db(Mutex::new(
        Connection::open("northwind.db").expect("No se pudo abrir northwind.db"),
    ));

    let _ = rocket::build()
        .manage(db)
        .attach(Cors)
        .mount("/", rocket::routes![
            list_customers,
            get_customer,
            create_customer,
            update_customer,
            delete_customer,
            preflight,
        ])
        .launch()
        .await?;

    Ok(())
}
