## Front End Implementation

### 1. Component Structure: How do you design component hierarchy to ensure reusability and maintainability?

First I'll map down all the components that we have in our initial design. From there, I would figure out which component that repeatedly being use. Personally, I'll make sure that component is colocated as close as the possible with code that using it in order to optimally using NextJS's automatic code-splitting. Usually I'll put the component into this hierarchy:

a. Common Component: Smallest unit of component. This component must be as generic as possible or it's almost being used in all pages, Examples in this project: Button, PageTitle, Footer, HeroImage, Icon, ImageAndContent, Modal, NavBar

b. Routes Component: Component that only being used within a certain route.

### 2. State Management: What approach do you use for state management (global vs local) and how do you decide between them?

Depends on where we're going to use the state. If all the pages will need the state, then I'll put it as global state, although state's layer not only on global vs local. We can also use context in order to manage state in broader scope, more than local state but less than global scope.

### 3. Responsive Strategy: What techniques do you implement to ensure consistency across different screen sizes?

Using media queries, responsive size unit like vw or vh, while testing it using real device browser (if possible) in order to make a delightful user experience. Sometimes utilizing devtools with smaller screen doesn't enough because the differences of desktop and mobile behaviour. For example, hover. It only works on desktop so we might have to handle it differently

### 4. Performance Optimization: What methods do you use to optimize bundle size and loading time in Nuxt.js/Next.js?

Colocate the component as close as possible to the code that use it would be the best way to start optimize the app, so pages will only import what they need. Also keep watching the bundle size everytime we made changes using next build (we can see the bundle size there), and compare with the initial bundle size. If there's significant size increment to the bundle, I'll do an investigation which import that caused that the increment. Usually I'm using import cost vscode's plugin, or sometimes I use bundle analyzer if I want to dig more.

### 5. Data Fetching: If using local JSON, how do you structure data to be scalable for supporting multiple page types?

I'll make sure that all the data meets the optimal data size, like make the data that sent to the frontend are all being used.

### 6. Content Structure: How do you organize content types (rooms, facilities, gallery) in a flexible data structure?

Analyze the initial design, see how all pages use each content types, collect all of them then make data model from there.

### 7. Vercel Deployment: What configurations are needed for optimal performance on Vercel?

I'm not sure about this since I rarely deploy to Vercel and optimize it in Vercel side, but from what I read, we can do performance optimization by utilizing edge network so the data can be stored in a place as close as possible with the user that access

### 8. Environment Setup: How do you set up environment variables for development vs production?

Using postfix on different .env files, for example production using .env while for local purpose I use .env.local

### 9. Asset Optimization: What is your strategy for optimally handling images, fonts, and static assets?

In NextJS context, using NextJS built-in Image component should do the heavy-lifting like on-the-fly image resizing, priority loading, automatic lazy loading, and caching

For font, we can use NextJS built-in next/font. Next/font optimization including automatic self-hosting where it will bring the font alongside the build and stores them to our application's static assets folder. By doing that, font will be served from our own CDN and domain, which will remove a DNS lookup process.

For static assets, putting them into public folder should optimize it automatically because the optimization that happened in build phase and make it available in cache.

### 10. Code Organization: How do you structure the project to facilitate collaboration and future development?

Colocate the code, make sure we put a minimum component and files that being used throughout the folders. While it also make the bundle size as minimum as possible, colocate the folder would make the other developer easy to understand the context and scope of the files.

### 11. Error Handling: What is your approach to handling different types of errors (network, data, UI) gracefully?

The first principle of handling error gracefully is make sure all the error cases will tell the users what happened and how to keep moving forward by giving them UI that could provide a path forward.

Other than that, one important thing is don't make the app crash. Some crashes might caused infinite loop which should be avoided at all cost because it gives user a bad experience. Also it's important as well to log every error that happened using datadog or sentry, so we can monitor easily about what happened in the user sides.
