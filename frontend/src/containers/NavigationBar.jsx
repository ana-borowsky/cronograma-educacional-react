import React from 'react';
import { TabButton } from "@/components/schedule/TabButton"

const NavigationBar = ({ currentPath = "/disciplines" }) => {

  const NavTab = ({ href, children, icon }) => {
    const isActive = href === currentPath;

    return (
      <a
        href={href}
        className={`
          flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-full
          transition duration-200 ease-in-out cursor-pointer
          ${isActive
            ? 'bg-gray-100 text-gray-800 border border-gray-300'
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
          }
        `}
      >
        {icon}
        <span>{children}</span>
      </a>
    );
  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-full bg-white border-b border-gray-200 flex justify-center items-center py-3">
        <div className="flex flex-row gap-2">
          <NavTab href="/disciplines">
            Disciplinas
          </NavTab>

          <NavTab href="/scheduleandtasks">
            Cronograma
          </NavTab>
        </div>
      </div>
    </div>
  )
}

export default NavigationBar