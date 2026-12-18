import { auth } from "../src/lib/auth";

interface SeedLogin {
  name: string;
  email: string;
  password: string;
}

const ACCOUNTS: SeedLogin[] = [
  {
    name: "KrishiHaat Admin",
    email: "admin@krishihaat.com",
    password: "Admin1234",
  },
  {
    name: "Abdul Karim",
    email: "operator1@krishihaat.com",
    password: "Operator1234",
  },
  {
    name: "Nasima Begum",
    email: "operator2@krishihaat.com",
    password: "Operator1234",
  },
  {
    name: "Jahangir Alam",
    email: "operator3@krishihaat.com",
    password: "Operator1234",
  },
  {
    name: "Rafiq Ahmed",
    email: "buyer1@krishihaat.com",
    password: "Buyer1234",
  },
  {
    name: "Sadia Islam",
    email: "buyer2@krishihaat.com",
    password: "Buyer1234",
  },
  {
    name: "Tanvir Hasan",
    email: "buyer3@krishihaat.com",
    password: "Buyer1234",
  },
];

async function run(): Promise<void> {
  for (const account of ACCOUNTS) {
    try {
      await auth.api.signUpEmail({
        body: {
          name: account.name,
          email: account.email,
          password: account.password,
        },
      });
      console.log(`created: ${account.email}`);
    } catch (error) {
      const message: string =
        error instanceof Error ? error.message : String(error);
      console.log(`skipped: ${account.email} (${message})`);
    }
  }
}

run()
  .then((): void => process.exit(0))
  .catch((error: Error): void => {
    console.error("Failed:", error.message);
    process.exit(1);
  });
