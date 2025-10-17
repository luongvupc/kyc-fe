async function main() {
    console.log('start');
    await Promise.resolve();
    console.log('after await');
  }
  main();
  console.log('outside');


async function main() {
    console.log('start');
    Promise.resolve().then(() => {
        console.log('after await');
    });
  }
  main();
  console.log('outside');