const groupsContainer = document.getElementById('groupsContainer');
const btnAddGroup = document.getElementById('btnAddGroup');
const groupModal = document.getElementById('groupModal');
const groupForm = document.getElementById('groupForm');
const btnCloseModal = document.getElementById('btnCloseModal');

let editingGroupId = null;

async function loadGroups() {
  const res = await fetch('/api/groups');
  const groups = await res.json();
  groupsContainer.innerHTML = '';

  groups.forEach(group => {
    const card = document.createElement('div');
    card.className = 'group-card glass-soft';

    card.innerHTML = `
      <div class="group-image-wrapper">
        <img src="${group.imageUrl || '/public/images/logo_rocord.svg'}" class="group-image" />
        ${group.hasPremium ? '<img src="/public/images/premium_star.svg" class="premium-star" />' : ''}
      </div>
      <div class="group-info">
        <h3>${group.name || 'Unnamed group'}</h3>
        <p>Owner: ${group.groupOwnerName || 'Unknown'}</p>
        <p>Roblox Group ID: ${group.robloxGroupId}</p>
        <p>Domain: ${group.customDomain || 'Not set'}</p>
      </div>
      <div class="group-actions">
        <button data-id="${group._id}" class="btn-edit">Edit</button>
        <button data-id="${group._id}" class="btn-delete">Delete</button>
      </div>
    `;

    groupsContainer.appendChild(card);
  });

  groupsContainer.querySelectorAll('.btn-edit').forEach(btn => {
    btn.addEventListener('click', () => openEdit(btn.dataset.id));
  });

  groupsContainer.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', () => removeGroup(btn.dataset.id));
  });
}

function openModal() {
  groupModal.classList.remove('hidden');
}

function closeModal() {
  groupModal.classList.add('hidden');
  editingGroupId = null;
  groupForm.reset();
}

btnAddGroup.addEventListener('click', () => {
  editingGroupId = null;
  openModal();
});

btnCloseModal.addEventListener('click', closeModal);

groupForm.addEventListener('submit', async e => {
  e.preventDefault();
  const formData = new FormData(groupForm);
  const payload = Object.fromEntries(formData.entries());

  const method = editingGroupId ? 'PATCH' : 'POST';
  const url = editingGroupId ? `/api/groups/${editingGroupId}` : '/api/groups';

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  closeModal();
  loadGroups();
});

async function openEdit(id) {
  const res = await fetch('/api/groups');
  const groups = await res.json();
  const group = groups.find(g => g._id === id);
  if (!group) return;

  editingGroupId = id;
  groupForm.robloxGroupId.value = group.robloxGroupId;
  groupForm.name.value = group.name || '';
  groupForm.groupOwnerName.value = group.groupOwnerName || '';
  groupForm.imageUrl.value = group.imageUrl || '';
  groupForm.customDomain.value = group.customDomain || '';

  openModal();
}

async function removeGroup(id) {
  if (!confirm('Delete this group?')) return;
  await fetch(`/api/groups/${id}`, { method: 'DELETE' });
  loadGroups();
}

loadGroups();
