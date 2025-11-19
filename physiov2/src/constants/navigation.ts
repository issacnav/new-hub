export interface LinkItem {
    type: "link",
    href: string,
    label: string
}

export interface DropDownItem {
    type: "dropdown",
    label: string,
    children: LinkStore
}

export interface LinkStore {
    [key: string]: LinkItem | DropDownItem
}

export const links: LinkStore = {
    Home: {
        type: "link",
        href: "/",
        label: "Home",
    },
    Mcq: {
        type: "dropdown",
        label: "MCQ's",
        children: {
            Quiz: {
                type: "link",
                href: "/quiz",
                label: "Quiz",
            },
            FlashCard: {
                type: "link",
                href: "/flash-card",
                label: "Flash Card",
            },
            MockTest: {
                type: "link",
                href: "/mock-test",
                label: "Mock Test",
            },
        }
    },
    Articles: {
        type: "dropdown",
        label: "Articles",
        children: {
            OurBlogs: {
                type: "link",
                href: "/blog",
                label: "Our Blogs",
            },
            RehabProtocols: {
                type: "link",
                href: "/rehab-protocols",
                label: "Rehab Protocols",
            },
        }
    },
    AboutUs: {
        type: "link",
        href: "/about-us",
        label: "About Us",
    },
    Contact: {
        type: "link",
        href: "/contact",
        label: "Contact",
    },
}