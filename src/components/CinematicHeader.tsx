import React from "react";
import { Link } from "react-router-dom";
import "./CinematicHeader.css";

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface CinematicHeaderProps {
  title: string;
  backgroundImage: string;
  breadcrumbs: BreadcrumbItem[];
}

export const CinematicHeader: React.FC<CinematicHeaderProps> = ({
  title,
  backgroundImage,
  breadcrumbs,
}) => {
  return (
    <div className="cinematic-banner" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="cinematic-overlay"></div>
      <div className="cinematic-content">
        <h1 className="cinematic-title">{title}</h1>
        <nav className="cinematic-breadcrumbs" aria-label="breadcrumb">
          {breadcrumbs.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && <span className="breadcrumb-separator">/</span>}
              {item.path ? (
                <Link to={item.path} className="breadcrumb-link">
                  {item.label}
                </Link>
              ) : (
                <span className="breadcrumb-current">{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>
    </div>
  );
};
