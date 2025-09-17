const mainSection = document.getElementById("main-section")

const bookmarkListSection = document.getElementById("bookmark-list-section")

const formSection = document.getElementById("form-section")
const addBookmarkBtn = document.getElementById("add-bookmark-button")
const categoryDropdown = document.getElementById("category-dropdown")
const categoryName = document.querySelector(".category-name")
const closeFormBtn = document.getElementById("close-form-button")
const closeListBtn = document.getElementById("close-list-button")

const addBookmarkBtnForm = document.getElementById("add-bookmark-button-form")

const viewCategoryBtn = document.getElementById("view-category-button")
const categoryList = document.getElementById("category-list")
const deleteBookmarkBtn = document.getElementById("delete-bookmark-button")
const bookmarkName = document.getElementById("name");
const url = document.getElementById("url");


const getBookmarks = () => {
  try {
        const storedBookmarks = localStorage.getItem("bookmarks");
        const bookmarks = storedBookmarks ? JSON.parse(storedBookmarks) : [];

        if (Array.isArray(bookmarks) && bookmarks.every(b => b.name && b.category && b.url)) {
            return bookmarks;
        } else {
            return [];
        }
    } catch (error) {
        console.error("Error retrieving bookmarks from localStorage:", error);
        return [];
    }
}


const displayOrCloseForm = () => {
  mainSection.classList.toggle("hidden")
  formSection.classList.toggle("hidden")
}

const displayOrHideCategory = () => {
  mainSection.classList.toggle("hidden")
  bookmarkListSection.classList.toggle("hidden")

}

// let dropdownValue = ""
// categoryDropdown.addEventListener("change", (e) => {
//   dropdownValue = e.target.value 
// })
// console.log(dropdownValue)
// 1. Open the form
addBookmarkBtn.addEventListener("click", () => {
  categoryName.innerText = categoryDropdown.value;
  displayOrCloseForm();
});

// 2. Close the form
closeFormBtn.addEventListener("click", () => {
  displayOrCloseForm();
});

// 3. Save a bookmark
addBookmarkBtnForm.addEventListener("click", () => {
  const id = Date.now().toString()
  const name = bookmarkName.value.trim();
  const urlValue = url.value.trim();
  const category = categoryDropdown.value;

  if (!name || !urlValue || !category) {
    alert("Please fill in all fields before saving a bookmark.");
    return;
  }

  const bookmarks = getBookmarks();
  bookmarks.push({ id, name, url: urlValue, category });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  bookmarkName.value = "";
  url.value = "";
  displayOrCloseForm();
});

function renderCategoryList(category) {
  categoryName.innerText = category;
  categoryList.innerHTML = "";

  const bookmarks = getBookmarks();
  const filtered = bookmarks.filter(b => b.category === category);

  if (filtered.length === 0) {
    categoryList.innerHTML = "<p>No Bookmarks Found</p>";
  } else {
    filtered.forEach(bookmark => {
      categoryList.innerHTML += `
        <div>
          <input type="radio" 
                 id="bookmark-${bookmark.id}" 
                 value="${bookmark.id}" 
                 name="bookmark">
          <label for="bookmark-${bookmark.id}">
            <a href="${bookmark.url}" target="_blank">${bookmark.name}</a>
          </label>
        </div>
      `;
    });
  }
}


// 4. View category
viewCategoryBtn.addEventListener("click", () => {
  const category = categoryDropdown.value;
  renderCategoryList(category);

  displayOrHideCategory();
});

// 5. Close category view
closeListBtn.addEventListener("click", () => {
  displayOrHideCategory();
});

deleteBookmarkBtn.addEventListener("click", () => {
  const selectedRadio = document.querySelector('input[type="radio"]:checked');
  if (!selectedRadio) {
    alert("Please select a bookmark to delete.");
    return;
  }

  const bookmarkId = selectedRadio.value; // unique id from radio
  let bookmarks = getBookmarks();

  // remove the one with the matching id
  bookmarks = bookmarks.filter(b => b.id !== bookmarkId);

  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  // re-render the same category
  renderCategoryList(categoryDropdown.value);
});
