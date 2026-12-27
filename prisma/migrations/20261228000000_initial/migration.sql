CREATE TABLE requests (
  id SERIAL PRIMARY KEY, title VARCHAR(120) NOT NULL, category VARCHAR(40) NOT NULL,
  budget NUMERIC(12,2) NOT NULL CHECK (budget > 0), city VARCHAR(80) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "requests_category_createdAt_idx" ON requests(category, "createdAt");
CREATE TABLE quotes (
  id SERIAL PRIMARY KEY, "requestId" INTEGER NOT NULL REFERENCES requests(id) ON DELETE CASCADE ON UPDATE CASCADE,
  amount NUMERIC(12,2) NOT NULL CHECK (amount > 0)
);
CREATE INDEX "quotes_requestId_idx" ON quotes("requestId");
