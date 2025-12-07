document.addEventListener('DOMContentLoaded', function() {
  const backBtn = document.getElementById('backBtn');
  const notesList = document.getElementById('notesList');
  const noNotesElement = document.querySelector('.no-notes');

 
  backBtn.addEventListener('click', function() {
    window.close();
  });

 
  function formatDate(dateString) {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit', 
      minute: '2-digit' 
    };
    return new Date(dateString).toLocaleString(undefined, options);
  }

 
  async function copyToClipboard(text, button) {
    try {
      await navigator.clipboard.writeText(text);
      button.innerHTML = '<i class="fas fa-check"></i>';
      button.classList.add('copied');
      
      
      setTimeout(() => {
        button.innerHTML = '<i class="far fa-copy"></i>';
        button.classList.remove('copied');
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      button.innerHTML = '<i class="fas fa-times"></i>';
      setTimeout(() => {
        button.innerHTML = '<i class="far fa-copy"></i>';
      }, 2000);
    }
  }


  function showMessage(message, type = 'info') {
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.textContent = message;
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
      messageEl.classList.add('show');
    }, 10);
    
    setTimeout(() => {
      messageEl.classList.remove('show');
      setTimeout(() => messageEl.remove(), 300);
    }, 3000);
  }

  
  function loadNotes() {
    chrome.storage.local.get(['notes'], function(result) {
      const notes = result.notes || [];
      
      if (notes.length === 0) {
        noNotesElement.style.display = 'block';
        return;
      }
      
      noNotesElement.style.display = 'none';
      notesList.innerHTML = '';
      
      notes.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.className = 'note-item';
        noteElement.innerHTML = `
          <div class="note-time">
            <i class="far fa-clock"></i> ${formatDate(note.timestamp)}
          </div>
          <div class="note-content">${note.content.replace(/\n/g, '<br>')}</div>
          <div class="note-actions">
            <button class="action-button copy-button" data-content="${note.content.replace(/"/g, '&quot;')}" title="Copy to clipboard">
              <i class="far fa-copy"></i>
            </button>
            <button class="action-button delete-button" data-id="${note.id}" title="Delete note">
              <i class="far fa-trash-alt"></i>
            </button>
          </div>
        `;
        notesList.appendChild(noteElement);
      });

     
      document.querySelectorAll('.copy-button').forEach(button => {
        button.addEventListener('click', function(e) {
          e.stopPropagation();
          const content = this.getAttribute('data-content').replace(/<br>/g, '\n');
          copyToClipboard(content, this);
          showMessage('Note copied to clipboard!', 'success');
        });
      });

      document.querySelectorAll('.delete-button').forEach(button => {
        button.addEventListener('click', function(e) {
          e.stopPropagation();
          if (confirm('Are you sure you want to delete this note?')) {
            const noteId = parseInt(this.getAttribute('data-id'));
            deleteNote(noteId);
          }
        });
      });
    });
  }


  function deleteNote(noteId) {
    chrome.storage.local.get(['notes'], function(result) {
      const notes = result.notes || [];
      const updatedNotes = notes.filter(note => note.id !== noteId);
      
      chrome.storage.local.set({ notes: updatedNotes }, function() {
        showMessage('Note deleted!', 'success');
        loadNotes();
      });
    });
  }

 
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    
    .message {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: #333;
      color: white;
      padding: 12px 24px;
      border-radius: 4px;
      font-size: 14px;
      opacity: 0;
      transition: all 0.3s ease;
      z-index: 1000;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .message.show {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
    }
    
    .message-success {
      background: var(--success-color);
    }
    
    .message-error {
      background: var(--danger-color);
    }
  `;
  document.head.appendChild(style);


  loadNotes();
});
