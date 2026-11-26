//! ================= Variables =================
// مصفوفة كل جهات الاتصال، ولو في بيانات متسجلة في المتصفح بنجيبها وإلا تبدأ فاضية
var allContacts = JSON.parse(localStorage.getItem("allContacts")) || [];

// أزرار المودال والفورم
var addContactBtn = document.getElementById("addContactBtn");
var closeModalBtn = document.getElementById("closeModalBtn");
var cancelModalBtn = document.getElementById("cancelModalBtn");
var contactForm = document.getElementById("contactForm");

// عنصر المودال وتشغيله عن طريق Bootstrap
var modalElement = document.getElementById("contactModal");
var contactModal = new bootstrap.Modal(modalElement);

// خانات الإدخال داخل الفورم
var contactName = document.getElementById("contactName");
var contactPhone = document.getElementById("contactPhone");
var contactEmail = document.getElementById("contactEmail");
var contactAddress = document.getElementById("contactAddress");
var contactGroup = document.getElementById("contactGroup");
var contactNotes = document.getElementById("contactNotes");
var contactFavorite = document.getElementById("contactFavorite");
var contactEmergency = document.getElementById("contactEmergency");

//! ================= Events =================
// فتح المودال عند الضغط على زر إضافة جهة اتصال
addContactBtn.addEventListener("click", openModal);

// قفل المودال عند الضغط على زر الإغلاق أو الإلغاء
closeModalBtn.addEventListener("click", closeModal);
cancelModalBtn.addEventListener("click", closeModal);

// حفظ جهة الاتصال عند إرسال الفورم
contactForm.addEventListener("submit", saveContact);

//! ================= Functions =================
// تفضي الفورم وتفتح المودال
function openModal() {
  contactForm.reset();
  contactModal.show();
}

// تقفل المودال
function closeModal() {
  contactModal.hide();
}

// تحفظ المصفوفة في localStorage عشان البيانات متضعش بعد الـ Refresh
function saveToStorage() {
  localStorage.setItem("allContacts", JSON.stringify(allContacts));
}

// تجمع بيانات الفورم في object وتضيفها للمصفوفة وتحدث الشاشة
function saveContact(event) {
  event.preventDefault();

  var newContact = {
    id: Date.now(),
    name: contactName.value.trim(),
    phone: contactPhone.value.trim(),
    email: contactEmail.value.trim(),
    address: contactAddress.value.trim(),
    group: contactGroup.value,
    notes: contactNotes.value.trim(),
    isFavorite: contactFavorite.checked,
    isEmergency: contactEmergency.checked,
  };

  allContacts.push(newContact);
  saveToStorage();

  displayContacts();
  closeModal();

  Swal.fire({
    icon: "success",
    title: "Added!",
    text: "Contact has been saved successfully.",
    timer: 1500,
    showConfirmButton: false,
  });
}

// تحدث أرقام العدادات وقوائم المفضلة والطوارئ في الجنب
function updateUI() {
  var totalCount = allContacts.length;
  var favCount = 0;
  var emergencyCount = 0;
  var favListHTML = "";
  var emergencyListHTML = "";

  for (var i = 0; i < allContacts.length; i++) {
    var item = allContacts[i];
    var firstLetter = item.name ? item.name.charAt(0).toUpperCase() : "?";

    if (item.isFavorite) {
      favCount++;
      favListHTML += `
        <div class="d-flex align-items-center justify-content-between py-2 border-bottom">
          <div class="d-flex align-items-center gap-2 min-w-0">
            <span class="badge bg-warning text-dark rounded-circle p-2 fw-bold">${firstLetter}</span>
            <div class="min-w-0">
              <div class="fw-semibold small text-truncate">${item.name}</div>
              <div class="text-secondary small text-truncate">${item.phone}</div>
            </div>
          </div>
          <a href="tel:${item.phone}" class="btn btn-sm btn-success-subtle text-success rounded-circle" title="Call">
            <i class="fa-solid fa-phone"></i>
          </a>
        </div>
      `;
    }

    if (item.isEmergency) {
      emergencyCount++;
      emergencyListHTML += `
        <div class="d-flex align-items-center justify-content-between py-2 border-bottom">
          <div class="d-flex align-items-center gap-2 min-w-0">
            <span class="badge bg-danger text-white rounded-circle p-2 fw-bold">${firstLetter}</span>
            <div class="min-w-0">
              <div class="fw-semibold small text-truncate">${item.name}</div>
              <div class="text-secondary small text-truncate">${item.phone}</div>
            </div>
          </div>
          <a href="tel:${item.phone}" class="btn btn-sm btn-success-subtle text-success rounded-circle" title="Call">
            <i class="fa-solid fa-phone"></i>
          </a>
        </div>
      `;
    }
  }

  var statNumbers = document.querySelectorAll("#quick-stats h2");
  if (statNumbers.length >= 3) {
    statNumbers[0].textContent = totalCount;
    statNumbers[1].textContent = favCount;
    statNumbers[2].textContent = emergencyCount;
  }

  var sideBodies = document.querySelectorAll("aside .card-body");
  if (sideBodies.length >= 2) {
    sideBodies[0].innerHTML = favListHTML ? favListHTML : "No favorites yet";
    sideBodies[1].innerHTML = emergencyListHTML ? emergencyListHTML : "No emergency contacts";
  }
}

// تعرض كروت جهات الاتصال في الصفحة عن طريق loop
function displayContacts() {
  var contactsGrid = document.getElementById("contacts-grid");
  var cardsHTML = "";

  if (allContacts.length === 0) {
    contactsGrid.innerHTML = `
      <div class="col-12 text-center py-5 text-secondary">
        <i class="fa-regular fa-address-book fs-1 mb-2 d-block"></i>
        <div class="fw-semibold">No contacts found</div>
        <small>Click "Add Contact" to get started</small>
      </div>
    `;
    updateUI();
    return;
  }

  for (var i = 0; i < allContacts.length; i++) {
    var item = allContacts[i];
    var firstLetter = item.name ? item.name.charAt(0).toUpperCase() : "?";
    var favIconClass = item.isFavorite ? "fa-solid fa-star text-warning" : "fa-regular fa-star";
    var heartIconClass = item.isEmergency ? "fa-solid fa-heart text-danger" : "fa-regular fa-heart";

    cardsHTML += `
      <div class="col-12 col-sm-6">
        <div class="card h-100 border-0 shadow-sm rounded-4 lift-hover">
          <div class="card-body">
            <div class="d-flex align-items-start gap-3 mb-3">
              <div class="contact-avatar rounded-3 d-flex align-items-center justify-content-center text-white fw-bold fs-5 flex-shrink-0">${firstLetter}</div>
              <div class="min-w-0">
                <h3 class="h6 fw-bold mb-1 text-truncate">${item.name}</h3>
                <div class="d-flex align-items-center gap-2 text-secondary small">
                  <span class="badge bg-primary-subtle text-primary p-1"><i class="fa-solid fa-phone"></i></span>
                  <span class="text-truncate">${item.phone}</span>
                </div>
              </div>
            </div>

            <div class="d-flex flex-column gap-2 small text-secondary">
              <div class="d-flex align-items-center gap-2 text-truncate">
                <span class="badge bg-info-subtle text-primary p-1"><i class="fa-solid fa-envelope"></i></span>
                <span class="text-truncate">${item.email || "No email"}</span>
              </div>
              <div class="d-flex align-items-center gap-2 text-truncate">
                <span class="badge bg-success-subtle text-success p-1"><i class="fa-solid fa-location-dot"></i></span>
                <span class="text-truncate">${item.address || "No address"}</span>
              </div>
            </div>

            <div class="mt-3 d-flex flex-wrap gap-2">
              ${item.group ? `<span class="badge bg-primary-subtle text-primary text-capitalize">${item.group}</span>` : ""}
              ${item.isEmergency ? `<span class="badge bg-danger-subtle text-danger">Emergency</span>` : ""}
            </div>
          </div>

          <div class="card-footer bg-light border-0 d-flex align-items-center justify-content-between py-2 px-3">
            <div class="d-flex gap-1">
              <a href="tel:${item.phone}" class="btn btn-sm btn-success-subtle text-success action-btn" title="Call">
                <i class="fa-solid fa-phone"></i>
              </a>
              <a href="mailto:${item.email}" class="btn btn-sm btn-primary-subtle text-primary action-btn" title="Email">
                <i class="fa-solid fa-envelope"></i>
              </a>
            </div>
            <div class="d-flex gap-1">
              <button type="button" onclick="toggleFavorite(${i})" class="btn btn-sm btn-light text-secondary action-btn" title="Favorite"><i class="${favIconClass}"></i></button>
              <button type="button" onclick="toggleEmergency(${i})" class="btn btn-sm btn-light text-secondary action-btn" title="Emergency"><i class="${heartIconClass}"></i></button>
              <button type="button" class="btn btn-sm btn-light text-secondary action-btn" title="Edit"><i class="fa-solid fa-pen"></i></button>
              <button type="button" onclick="deleteContact(${i})" class="btn btn-sm btn-light text-danger action-btn" title="Delete"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  contactsGrid.innerHTML = cardsHTML;
  updateUI();
}

// تعكس حالة المفضلة (صح/غلط) لجهة اتصال معينة
function toggleFavorite(index) {
  allContacts[index].isFavorite = !allContacts[index].isFavorite;
  saveToStorage();
  displayContacts();
}

// تعكس حالة الطوارئ (صح/غلط) لجهة اتصال معينة
function toggleEmergency(index) {
  allContacts[index].isEmergency = !allContacts[index].isEmergency;
  saveToStorage();
  displayContacts();
}

// تحذف جهة الاتصال بعد تأكيد المستخدم من خلال SweetAlert2
function deleteContact(index) {
  var contactNameText = allContacts[index].name;

  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete " + contactNameText + "?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc3545",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  }).then(function (result) {
    if (result.isConfirmed) {
      allContacts.splice(index, 1);
      saveToStorage();
      displayContacts();

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Contact has been deleted.",
        timer: 1400,
        showConfirmButton: false,
      });
    }
  });
}

// تشغيل العرض أول ما الصفحة تفتح
displayContacts();
