document.addEventListener('DOMContentLoaded', function() {
  const noteText = document.getElementById('noteText');
  const saveBtn = document.getElementById('saveBtn');
  const viewAllBtn = document.getElementById('viewAllBtn');
  const clearBtn = document.getElementById('clearBtn');
  const status = document.getElementById('status');


  function showStatus(message, isError = false) {
    status.textContent = message;
    status.className = isError ? 'error' : '';
    
   
    setTimeout(() => {
      status.textContent = '';
      status.className = '';
    }, 2000);
  }

  
  saveBtn.addEventListener('click', function() {
    const note = noteText.value.trim();
    if (!note) {
      showStatus('Cannot save empty note!', true);
      return;
    }
    
   
    const originalText = saveBtn.innerHTML;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    saveBtn.disabled = true;
    
   
    chrome.storage.local.get(['notes'], function(result) {
      const notes = result.notes || [];
      const timestamp = new Date().toISOString();
      
     
      notes.unshift({
        id: Date.now(),
        content: note,
        timestamp: timestamp
      });
      
 
      chrome.storage.local.set({ notes: notes }, function() {
     
        saveBtn.innerHTML = originalText;
        saveBtn.disabled = false;
        
       
        showStatus('Note saved successfully!');
        
       
        noteText.value = '';
        
      
        noteText.focus();
      });
    });
  });

  // View all notes
  viewAllBtn.addEventListener('click', function() {
    // Save current note if not empty
    const note = noteText.value.trim();
    if (note) {
      if (confirm('You have an unsaved note. Would you like to save it before viewing all notes?')) {
        saveBtn.click();
        // The save handler will open the notes page after saving
        return;
      }
    }
    chrome.tabs.create({ url: chrome.runtime.getURL('notes.html') });
  });

  // Clear current note
  clearBtn.addEventListener('click', function() {
    if (noteText.value.trim() && confirm('Are you sure you want to clear this note?')) {
      noteText.value = '';
      showStatus('Note cleared!');
      noteText.focus();
    }
  });

  // Allow saving with Ctrl+Enter
  noteText.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      saveBtn.click();
    }
  });

  // Focus the textarea when the popup opens
  noteText.focus();
});
