import React, { useEffect, useRef, useState } from 'react';
import { Modal } from 'bootstrap';

export default function ChatBox() {
  const modalElement = useRef(null);
  const modalInstance = useRef(null);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!modalElement.current) return undefined;
    modalInstance.current = Modal.getOrCreateInstance(modalElement.current, {
      backdrop: true,
      keyboard: true,
      focus: true,
    });

    const clearFeedback = () => setFeedback('');
    modalElement.current.addEventListener('hidden.bs.modal', clearFeedback);

    return () => {
      modalElement.current?.removeEventListener('hidden.bs.modal', clearFeedback);
      modalInstance.current?.dispose();
      modalInstance.current = null;
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    setFeedback('Pesan berhasil disiapkan. Form ini belum terhubung ke server pengiriman.');
  };

  return (
    <>
      <button
        type="button"
        className="tripzap-floating-button tripzap-chat-button"
        onClick={() => modalInstance.current?.show()}
        aria-label="Buka chat"
        title="Chat"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-5.5A7.5 7.5 0 1 1 20 11.5Z" />
          <path d="M7.5 10h9M7.5 13.5h6" />
        </svg>
      </button>

      <div
        ref={modalElement}
        className="modal fade tripzap-chat-modal"
        tabIndex="-1"
        aria-labelledby="tripzapChatTitle"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title" id="tripzapChatTitle">Silahkan berikan pesan disini!</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup" />
              </div>
              <div className="modal-body">
                <div className="chat-form-field">
                  <label htmlFor="tripzapChatName" className="form-label">Nama</label>
                  <input id="tripzapChatName" name="name" type="text" className="form-control" placeholder="Masukkan nama Anda" required />
                </div>
                <div className="chat-form-field">
                  <label htmlFor="tripzapChatEmail" className="form-label">Email</label>
                  <input
                    id="tripzapChatEmail"
                    name="email"
                    type="email"
                    className="form-control tripzap-chat-email-field"
                    placeholder="nama@example.com"
                    style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '11px', lineHeight: 1.35 }}
                    required
                  />
                </div>
                <div className="chat-form-field chat-form-field-message">
                  <label htmlFor="tripzapChatMessage" className="form-label">Isi Pesan</label>
                  <textarea id="tripzapChatMessage" name="message" className="form-control" rows="4" placeholder="Tuliskan pesan Anda di sini..." required />
                </div>
                {feedback && <div className="alert alert-info mt-2 mb-0" role="status">{feedback}</div>}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                <button type="submit" className="btn btn-primary">kirim pesan</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .tripzap-chat-modal input#tripzapChatEmail.tripzap-chat-email-field,
        .tripzap-chat-modal input#tripzapChatEmail.tripzap-chat-email-field::placeholder,
        .tripzap-chat-modal input#tripzapChatEmail.tripzap-chat-email-field::-webkit-input-placeholder,
        .tripzap-chat-modal input#tripzapChatEmail.tripzap-chat-email-field::-moz-placeholder {
          font-family: Arial, Helvetica, sans-serif !important;
          font-size: 11px !important;
          font-weight: 400 !important;
          line-height: 1.35 !important;
          letter-spacing: normal !important;
        }
      `}</style>
    </>
  );
}
