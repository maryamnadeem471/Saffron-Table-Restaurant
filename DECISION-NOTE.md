# Decision Note — Saffron Table

The main design decision was to prioritise a clear, usable experience on small phones and slower connections rather than add decorative features. I used plain HTML, CSS and vanilla JavaScript instead of a large UI framework. This keeps the page structure straightforward and avoids downloading a framework’s CSS and JavaScript for a small one-page site.

I left out background video, carousels, animated transitions, icon libraries and image-based menu cards. These features were not necessary to help a customer find food or prices, and they could add network requests or make the page harder to use. The menu is written as HTML text so its eight sample dishes and prices remain readable without downloading separate images.

The page uses one local hero image, a system-font stack, responsive CSS Grid layouts and a small JavaScript file for the mobile navigation and menu filters. The layout adapts to narrow screens, while visible keyboard focus, semantic landmarks, descriptive image alternative text and accessible filter states support usability.

The task brief did not provide an actual restaurant phone number or opening hours. I have not invented either detail: the page identifies Gujranwala as the location and clearly explains that timings and a direct restaurant WhatsApp number need confirmation. The menu and prices are labelled as sample demonstration content.
