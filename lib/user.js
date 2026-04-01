import jwt from "jsonwebtoken";

export function middleware(req) {
  const token = req.cookies.get("token");

  if (!token) {
    return Response.redirect("/login");
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    return Response.next();
  } catch {
    return Response.redirect("/login");
  }
}