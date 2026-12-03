use laravel::prelude::*;

use crate::http::handlers::welcome;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);
    route.get("/docs", welcome::docs);

    route.fallback(async || laravel::abort(404));
}
