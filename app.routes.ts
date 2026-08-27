import { Routes } from "@angular/router";
import { LoginComponent } from "./login.component";
import { MenuComponent } from "./menu.component";

export const routes: Routes = [
  { path: "", pathMatch: "full", redirectTo: "login" },
  { path: "login", component: LoginComponent },
  { path: "hotel", component: MenuComponent },
  { path: "**", redirectTo: "login" }
];
