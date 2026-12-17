use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    inertia::render("Welcome", props! { laravelVersion => laravel::VERSION })
}

pub async fn docs() -> Page {
    inertia::render("Docs", props! { 
        laravelVersion => "sdfawfsdfasdfadsf",
        number => laravel::VERSION
    })
}

pub async fn quickstart() -> Page {
    inertia::render("Quickstart", props! { laravelVersion => laravel::VERSION })
}
