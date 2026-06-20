// ১. পেজ পরিবর্তন করার ফাংশন
function switchPage(pageId, menuItem) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active-page'));

    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active-page');
    }
    
    if (menuItem) {
        menuItem.classList.add('active');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ২. প্রোডাক্ট সিলেক্ট করে অর্ডার পেজে পাঠানোর ফাংশন
function orderProduct(productName) {
    const selectBox = document.getElementById('productSelect');
    if (selectBox) {
        selectBox.value = productName;
    }
    
    const checkoutBtn = document.getElementById('nav-checkout');
    switchPage('checkout', checkoutBtn);
}

// ৩. অর্ডার সরাসরি আপনার হোয়াটসঅ্যাপে পাঠানোর সবচেয়ে শক্তিশালী ফাংশন
function confirmOrder(event) {
    event.preventDefault();
    
    // সরাসরি নির্দিষ্ট আইডি (ID) ধরে ইনপুট ডেটা রিড করা
    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const address = document.getElementById('custAddress').value;
    const product = document.getElementById('productSelect').value;
    
    // আপনার দেওয়া সঠিক ও ভেরিফাইড হোয়াটসঅ্যাপ নাম্বার
    const myWhatsAppNumber = "8801953679596"; 
    
    // হোয়াটসঅ্যাপ মেসেজের সুন্দর সাজানো টেক্সট
    const message = "হ্যালো! আমি একটি প্রোডাক্ট অর্ডার করতে চাই।\n\n" +
                    "📦 *প্রোডাক্ট:* " + product + "\n" +
                    "👤 *নাম:* " + name + "\n" +
                    "📞 *মোবাইল:* " + phone + "\n" +
                    "📍 *ঠিকানা:* " + address;
    
    // ব্রাউজার লিঙ্কের সুবিধার জন্য টেক্সটটিকে এনকোড করা
    const encodedMessage = encodeURIComponent(message);
    
    // ফাইনাল হোয়াটসঅ্যাপ লিঙ্ক URL
    const whatsappUrl = "https://wa.me" + myWhatsAppNumber + "?text=" + encodedMessage;
    
    alert('ধন্যবাদ! আপনার অর্ডারের তথ্যসহ হোয়াটসঅ্যাপে নিয়ে যাওয়া হচ্ছে।');
    
    // বর্তমান উইন্ডোতেই জোরপূর্বক (Forcefully) লিঙ্কটি ওপেন করার সবচেয়ে শক্তিশালী কোড
    window.open(whatsappUrl, "_self");
}
