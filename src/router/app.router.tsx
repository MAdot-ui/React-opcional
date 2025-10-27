import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ListScene, DetailScene } from "../scenes";
import { switchRoutes } from "../router";
import { AppLayout } from "../layouts";

export const AppRouter: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={switchRoutes.list} />} />
        <Route
          path="*"
          element={
            <AppLayout>
              <Routes>
                <Route path={switchRoutes.list} element={<ListScene />} />
                <Route path={switchRoutes.detail} element={<DetailScene />} />
                <Route path="*" element={<Navigate to={switchRoutes.list} />} />
              </Routes>
            </AppLayout>
          }
        />
      </Routes>
    </Router>
  );
};
