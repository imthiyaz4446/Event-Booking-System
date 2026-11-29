async function run() {
  const eventId = "cmx0mlg0i0001ec0x7wr9m2n3";
  const userId = "cmx0m5chu0000ec0xwoyxq5jo";

  const requests = Array.from({ length: 10 }, () =>
    fetch("http://localhost:3000/api/holds", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        eventId,
        quantity: 1,
      }),
    }).then((r) => r.json())
  );

  const results = await Promise.all(requests);

  const successes = results.filter((r: any) => r.success);

  console.log(`Successful holds: ${successes.length}`);
  console.log(JSON.stringify(results, null, 2));
}

run();