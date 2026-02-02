/**
 * Admin Type Definitions
 * JSDoc type definitions for TypeScript-like type checking in JavaScript
 */

/**
 * @typedef {Object} StatData
 * @property {string} value - The main display value (e.g., "$45,231", "1,248")
 * @property {string} change - Percentage change (e.g., "+12.5%", "-2.4%")
 * @property {string} previousPeriod - Previous period value for comparison
 * @property {'up'|'down'} trend - Trend direction indicator
 */

/**
 * @typedef {Object} Agent
 * @property {string} id - Agent unique identifier
 * @property {string} name - Agent full name
 * @property {string} email - Agent email address
 * @property {string} phone - Agent phone number
 * @property {number} orders - Total orders handled
 * @property {number} providers - Associated service providers count
 * @property {string} createdOn - Account creation date
 * @property {'Active'|'Inactive'} status - Account status
 */

/**
 * @typedef {Object} Product
 * @property {number} id - Product unique identifier
 * @property {string} name - Product name
 * @property {string} category - Product category
 * @property {string} sku - Product SKU code
 * @property {number} stock - Available stock quantity
 * @property {number} price - Product price
 * @property {number} sold - Total units sold
 * @property {string} image - Product image URL
 */

/**
 * @typedef {Object} Category
 * @property {string} id - Category unique identifier
 * @property {string} name - Category name
 * @property {number} productsCount - Number of products in category
 * @property {string} description - Category description
 * @property {string} image - Category image URL
 * @property {boolean} status - Category active status
 */

/**
 * @typedef {Object} ChartDataPoint
 * @property {string} day - Day of week (Mon, Tue, etc.)
 * @property {number} value - Numeric value for the day
 */

/**
 * @typedef {Object} SidebarMenuItem
 * @property {string} id - Menu item unique identifier
 * @property {string} name - Display name
 * @property {React.ReactNode} icon - Icon component
 * @property {string} href - Navigation URL
 */

/**
 * @typedef {Object} SidebarMenuSection
 * @property {string} title - Section title
 * @property {SidebarMenuItem[]} items - Menu items in this section
 */

/**
 * @typedef {Object} PaginationProps
 * @property {number} currentPage - Current active page number
 * @property {number} totalPages - Total number of pages
 * @property {function(number): void} onPageChange - Callback when page changes
 */

/**
 * @typedef {Object} TableColumn
 * @property {string} key - Column data key
 * @property {string} label - Column header label
 * @property {function(any): React.ReactNode} [render] - Custom render function
 * @property {string} [className] - Custom CSS classes
 */

/**
 * @typedef {Object} AdminUser
 * @property {string} email - Admin email
 * @property {string} role - Admin role
 * @property {string} name - Admin name
 * @property {string} [avatar] - Admin avatar URL
 */

export {};
