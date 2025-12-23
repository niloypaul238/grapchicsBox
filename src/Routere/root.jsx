import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../Component/Home";
import Work from "../Component/Work";
import Service from "../Component/Service";
import Contuct from "../Component/Contuct";
import Project from "../Component/Project";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children:[
        {
            path:'/',
            index:true,
            Component:Home
        },
        {
            path:'/service',
            Component:Service
        },
        {
            path:'/contuct',
            Component:Contuct
        },
        {
          path:'/projects',
          Component:Project
        }
    ]
  },
]);