import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const adminUser = await prisma.adminUser.upsert({
    where: { email: 'admin@cwcommerce.com' },
    update: {},
    create: {
      email: 'admin@cwcommerce.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'admin',
    },
  })

  console.log('Created admin user:', adminUser.email)

  // Create sample pages
  const aboutPage = await prisma.page.upsert({
    where: { slug: 'about' },
    update: {},
    create: {
      title: 'About Us',
      slug: 'about',
      content: `<h1>About Mission Good Food</h1>
<p>We are dedicated to providing healthy, organic food options for our community. Our mission is to promote sustainable farming practices and deliver nutritious products that support a healthy lifestyle.</p>
<h2>Our Story</h2>
<p>Founded with a passion for healthy living, Mission Good Food has been serving the community for years, bringing the best organic products directly to your table.</p>`,
      status: 'published',
      publishedAt: new Date(),
    },
  })

  const servicesPage = await prisma.page.upsert({
    where: { slug: 'services' },
    update: {},
    create: {
      title: 'Our Services',
      slug: 'services',
      content: `<h1>Our Services</h1>
<p>We offer a comprehensive range of services to meet your organic food needs:</p>
<ul>
<li>Fresh organic produce delivery</li>
<li>Custom meal planning</li>
<li>Nutrition consultation</li>
<li>Educational workshops</li>
<li>Community farming programs</li>
</ul>`,
      status: 'published',
      publishedAt: new Date(),
    },
  })

  const contactPage = await prisma.page.upsert({
    where: { slug: 'contact' },
    update: {},
    create: {
      title: 'Contact Us',
      slug: 'contact',
      content: `<h1>Contact Us</h1>
<p>Get in touch with us for any inquiries about our products and services.</p>
<h2>Contact Information</h2>
<p><strong>Email:</strong> info@missiongoodfood.com<br>
<strong>Phone:</strong> (555) 123-4567<br>
<strong>Address:</strong> 123 Main St, City, State 12345</p>
<h2>Business Hours</h2>
<p>Monday - Friday: 9:00 AM - 6:00 PM<br>
Saturday: 10:00 AM - 4:00 PM<br>
Sunday: Closed</p>`,
      status: 'published',
      publishedAt: new Date(),
    },
  })

  console.log('Created pages:', aboutPage.title, servicesPage.title, contactPage.title)

  // Create menus
  const headerMenu = await prisma.menu.upsert({
    where: { id: 'header-menu' },
    update: {},
    create: {
      id: 'header-menu',
      name: 'Main Navigation',
      type: 'header',
    },
  })

  const footerMenu = await prisma.menu.upsert({
    where: { id: 'footer-menu' },
    update: {},
    create: {
      id: 'footer-menu',
      name: 'Footer Links',
      type: 'footer',
    },
  })

  console.log('Created menus:', headerMenu.name, footerMenu.name)

  // Create menu items
  await prisma.menuItem.upsert({
    where: { id: 'home-item' },
    update: {},
    create: {
      id: 'home-item',
      label: 'Home',
      type: 'link',
      url: '/',
      order: 0,
      menuId: headerMenu.id,
    },
  })

  await prisma.menuItem.upsert({
    where: { id: 'about-item' },
    update: {},
    create: {
      id: 'about-item',
      label: 'About',
      type: 'page',
      url: '/about',
      order: 1,
      menuId: headerMenu.id,
      pageId: aboutPage.id,
    },
  })

  await prisma.menuItem.upsert({
    where: { id: 'services-item' },
    update: {},
    create: {
      id: 'services-item',
      label: 'Services',
      type: 'page',
      url: '/services',
      order: 2,
      menuId: headerMenu.id,
      pageId: servicesPage.id,
    },
  })

  await prisma.menuItem.upsert({
    where: { id: 'contact-item' },
    update: {},
    create: {
      id: 'contact-item',
      label: 'Contact',
      type: 'page',
      url: '/contact',
      order: 0,
      menuId: footerMenu.id,
      pageId: contactPage.id,
    },
  })

  console.log('Created menu items')
  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
