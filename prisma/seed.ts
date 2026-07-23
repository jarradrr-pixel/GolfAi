import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const holes = [
    { number: 1, par: 3, distance: 132 },
    { number: 2, par: 3, distance: 161 },
    { number: 3, par: 4, distance: 373 },
    { number: 4, par: 3, distance: 150 },
    { number: 5, par: 3, distance: 218 },
    { number: 6, par: 3, distance: 128 },
    { number: 7, par: 4, distance: 287 },
    { number: 8, par: 3, distance: 164 },
    { number: 9, par: 3, distance: 191 },
    { number: 10, par: 3, distance: 191 },
    { number: 11, par: 3, distance: 164 },
    { number: 12, par: 5, distance: 486 },
    { number: 13, par: 3, distance: 166 },
    { number: 14, par: 4, distance: 411 },
    { number: 15, par: 3, distance: 209 },
    { number: 16, par: 3, distance: 114 },
    { number: 17, par: 3, distance: 87 },
    { number: 18, par: 4, distance: 410 },
  ];

  const course = await prisma.course.upsert({
    where: { name: "Simbithi Country Club" },
    update: {},
    create: { name: "Simbithi Country Club" },
  });

  console.log(`Course ready: ${course.name} (${course.id})`);

  for (const hole of holes) {
    await prisma.hole.upsert({
      where: {
        courseId_number: {
          courseId: course.id,
          number: hole.number,
        },
      },
      update: { par: hole.par, distance: hole.distance },
      create: {
        courseId: course.id,
        number: hole.number,
        par: hole.par,
        distance: hole.distance,
      },
    });
  }

  console.log(`Seeded ${holes.length} holes for ${course.name}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });