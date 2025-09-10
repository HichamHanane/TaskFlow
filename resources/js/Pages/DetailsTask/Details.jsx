import React from 'react'
import './Details.css'
import { IoIosClose } from "react-icons/io";

function Details({ handleClosePopup, task }) {
  return (
    <div className="modal-backdrop" >
      <div className="modal-container">
        <div className="modal-header">
          <h2 className="modal-title">Task Details</h2>
          <button className="close-btn" onClick={handleClosePopup}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="modal-body">
          <div className="detail-group">
            <p className="detail-label">Title</p>
            <p className="detail-text">{task?.title}</p>
          </div>
          <div className="detail-group">
            <p className="detail-label">Description</p>
            <p className="detail-text description">{task?.description}</p>
            {/* <p className="detail-text description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio, neque perspiciatis repellendus nihil, laborum voluptates autem porro pariatur praesentium tempore omnis cupiditate odit iure. Tempora dignissimos laborum dolorem fugit atque.</p> */}
          </div>
          <div className="detail-group">
            <p className="detail-label">Statut</p>
            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task?.status === 'done' ? 'bg-green-100 text-green-800' :
                task?.status === 'doing' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
              }`}>
              {task?.status}
            </span>
          </div>
          <div className="meta-info">
            <div className="detail-group">
              <p className="detail-label">Created By</p>
              <p className="detail-text">{task?.creator_name}</p>
            </div>
            <div className="detail-group">
              <p className="detail-label">Created at</p>
              <p className="detail-text">{task?.created_at.split('T')[0]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Details
