import React, { useState } from "react";
import { Check, X, ChevronLeft, ChevronRight } from "lucide-react";
import "./../../Styles/BodyComponents_Styles/Right_Show_Component.css";

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

interface Props {
  todos: Todo[];
}

const ITEMS_PER_PAGE = 5;

const RightShow: React.FC<Props> = ({ todos }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(todos.length / ITEMS_PER_PAGE);

  // Calcolo range da mostrare
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentTodos = todos.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  // funzione per mostrare ... se ci sono tante pagine
  const renderPagination = () => {
    let pages: (number | string)[] = [];

    if (totalPages <= 6) {
      // mostra tutte
      pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      // logica con i puntini
      if (currentPage <= 3) {
        pages = [1, 2, 3, 4, "...", totalPages];
      } else if (currentPage >= totalPages - 2) {
        pages = [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
      } else {
        pages = [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
      }
    }

    return pages.map((page, index) =>
      typeof page === "number" ? (
        <button
          key={index}
          className={`page ${page === currentPage ? "active" : ""}`}
          onClick={() => handlePageClick(page)}
        >
          {page}
        </button>
      ) : (
        <span key={index} className="dots">
          {page}
        </span>
      )
    );
  };

  return (
    <div className="rightcard-wrapper">
      <div className="right-card">
        <table className="right-table">
          <thead>
            <tr>
              <th>USER ID</th>
              <th>TITLE</th>
              <th>COMPLETED</th>
            </tr>
          </thead>
          <tbody className="Body_Show">
            {currentTodos.map((item) => (
              <tr key={item.id}>
                <td>{item.userId}</td>
                <td>{item.title}</td>
                <td className="status-cell">
                  {item.completed ? (
                    <Check size={20} className="icon-check" />
                  ) : (
                    <X size={20} className="icon-x" />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="pagination">
            {/* Bottone "precedente" */}
            <button
              className="page"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft size={16} />
            </button>

            {renderPagination()}

            {/* Bottone "successivo" */}
            <button
              className="page"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RightShow;
