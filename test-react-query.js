const { QueryClient, MutationObserver } = require('@tanstack/query-core');

async function run() {
  const queryClient = new QueryClient();
  let calls = 0;
  
  const observer = new MutationObserver(queryClient, {
    mutationFn: async (vars) => {
      calls++;
      console.log('Mutating:', vars);
      await new Promise(r => setTimeout(r, 100));
      return vars + ' result';
    }
  });

  const promises = [
    observer.mutate('A'),
    observer.mutate('B')
  ];

  const results = await Promise.all(promises);
  console.log('Results:', results);
  console.log('Calls:', calls);
}
run();
