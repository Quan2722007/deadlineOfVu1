const contents = [
    {
        nameBook: "THÉP ĐÃ TÔI THẾ ĐẤY",
        nameAthor: "NIKOLAI OSTROVSKY",
        nameTranslator: "Đào Minh Hiệp",
        namePublisher: "Nhà xuất bản Văn học",
    },
];
contents.forEach((content) => {
    const listContent = document.querySelector(".listContent");
    listContent.innerHTML += `
        <li>Tên sách: <span class="name">${content.nameBook}</span></li>
        <li>Tên tác giả: <span class="name">${content.nameAthor}</span></li>
        <li>Tên nhà phiên dịch: <span class="name">${content.nameTranslator}</span></li>
        <li>Tên nhà xuất bản: <span class="name">${content.namePublisher}</span></li>
    `;
});
