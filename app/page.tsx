"use client";
import React, { useState } from "react";

const Home = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "form">("overview");
  const [mode, setMode] = useState<"file" | "url">("file");

  return (
    <main className="relative min-h-screen overflow-y-scroll no-scrollbar bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-black">
      {/* Background accents similar to Tailwind's homepage */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-10%] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-fuchsia-400/20 blur-3xl dark:bg-fuchsia-500/10" />
        <div className="absolute right-[-10%] top-[10%] h-[30rem] w-[30rem] rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-500/10" />
        <div className="absolute left-[-10%] bottom-[5%] h-[28rem] w-[28rem] rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.6),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0.4),transparent_50%)]" />
        {/* Subtle grid background */}
        <div className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(148,163,184,.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,.15)_1px,transparent_1px)] [background-size:24px_24px] [background-position:center]" />
      </div>

      {/* Vertical dividers aligned to content bounds (90rem container) */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 right-0 -z-10">
        <div className="absolute inset-y-0 left-[calc(50%-45rem)] w-px bg-gradient-to-b from-transparent via-slate-300/30 to-transparent dark:via-slate-700/40" />
        <div className="absolute inset-y-0 right-[calc(50%-45rem)] w-px bg-gradient-to-b from-transparent via-slate-300/30 to-transparent dark:via-slate-700/40" />
      </div>

      {/* Page container */}
      <div className="mx-auto max-w-[100rem] px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
        {/* Global hero visible on all tabs */}
        <section className="mx-auto max-w-4xl text-center">
          <h1 className="text-balance bg-gradient-to-b from-slate-900 to-slate-700 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl dark:from-white dark:to-slate-300">Retrieval-Augmented Generation (RAG)</h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-600 dark:text-slate-300">Build better answers by combining an LLM with your own knowledge base using LangChain.</p>
        </section>
        {/* Horizontal divider */}
        <div className="mx-auto mt-10 h-px max-w-[90rem] bg-gradient-to-r from-transparent via-slate-300/40 to-transparent dark:via-slate-700/40" />
        {/* Tab bar */}
        <div className="mx-auto mt-6 flex w-full max-w-xl items-center justify-center">
          <div className="inline-flex rounded-full border border-slate-200 bg-white/70 p-1 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-white/5">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`rounded-full px-5 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 dark:focus-visible:ring-sky-400/40 ${
                activeTab === "overview"
                  ? "bg-white text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 dark:bg-slate-900/60 dark:text-white dark:ring-slate-700"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("architecture")}
              className={`rounded-full px-5 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 dark:focus-visible:ring-sky-400/40 ${
                activeTab === "architecture"
                  ? "bg-white text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 dark:bg-slate-900/60 dark:text-white dark:ring-slate-700"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              Architecture
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("form")}
              className={`rounded-full px-5 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 dark:focus-visible:ring-sky-400/40 ${
                activeTab === "form"
                  ? "bg-white text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 dark:bg-slate-900/60 dark:text-white dark:ring-slate-700"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              Form
            </button>
          </div>
        </div>

        {activeTab === "overview" && (
          <>

            {/* Two-column intro cards like Tailwind marketing sections */}
            <section className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2">
              <article className="group rounded-2xl border border-slate-200 bg-white/60 p-6 shadow-sm backdrop-blur transition hover:shadow-md dark:border-slate-800 dark:bg-white/5">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Index</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Load documents, split into chunks, embed, and store in a vector database.</p>
              </article>
              <article className="group rounded-2xl border border-slate-200 bg-white/60 p-6 shadow-sm backdrop-blur transition hover:shadow-md dark:border-slate-800 dark:bg-white/5">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Retrieve &amp; Generate</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">For a query, fetch relevant chunks, format a prompt with context, and have the LLM produce an answer.</p>
              </article>
            </section>

            {/* Content body styled like documentation/feature section on the homepage */}
            <section className="mt-16 rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur sm:p-8 dark:border-slate-800 dark:bg-white/5">
              <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                A typical LangChain RAG flow:
              </h3>

              <ol className="mt-6 space-y-8">
                <li className="rounded-xl bg-slate-50/80 p-5 ring-1 ring-inset ring-slate-200 dark:bg-slate-900/40 dark:ring-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white">1) Load</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">Use Document Loaders to pull content from files, web pages, or APIs.</p>
                </li>

                <li className="rounded-xl bg-slate-50/80 p-5 ring-1 ring-inset ring-slate-200 dark:bg-slate-900/40 dark:ring-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white">2) Split</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">Use Text Splitters to chunk documents for better retrieval and prompt fit.</p>
                </li>

                <li className="rounded-xl bg-slate-50/80 p-5 ring-1 ring-inset ring-slate-200 dark:bg-slate-900/40 dark:ring-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white">3) Embed &amp; Store</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">Create vector embeddings and persist them in a VectorStore (e.g., FAISS, Pinecone, Chroma).</p>
                </li>

                <li className="rounded-xl bg-slate-50/80 p-5 ring-1 ring-inset ring-slate-200 dark:bg-slate-900/40 dark:ring-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white">4) Retrieve</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">Convert the vector store to a Retriever and fetch the most relevant chunks for a query.</p>
                </li>

                <li className="rounded-xl bg-slate-50/80 p-5 ring-1 ring-inset ring-slate-200 dark:bg-slate-900/40 dark:ring-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white">5) Generate</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">Construct a prompt with context and call the LLM to produce the final answer. Optionally add re-ranking or citations.</p>
                </li>
              </ol>
            </section>
            {/* Horizontal divider */}
            <div className="mx-auto mt-16 h-px max-w-[90rem] bg-gradient-to-r from-transparent via-slate-300/40 to-transparent dark:via-slate-700/40" />
          </>
        )}

        {activeTab === "architecture" && (
          <section className="mx-auto mt-12 max-w-5xl">
            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur dark:border-slate-800 dark:bg-white/5">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">High-level RAG Architecture</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">A user query is augmented with retrieved knowledge before being sent to the LLM. Below are both the Indexing and Query-time (Retrieval & Generation) flows from the LangChain tutorial, followed by detailed implementation guidance.</p>

                {/* Official LangChain diagrams */}
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <figure className="rounded-2xl border border-slate-200 bg-white/60 p-3 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <img
                      src="https://python.langchain.com/assets/images/rag_indexing-8160f90a90a33253d0154659cf7d453f.png"
                      alt="LangChain RAG Indexing diagram"
                      className="mx-auto h-auto w-full rounded-xl ring-1 ring-black/5"
                    />
                    <figcaption className="mt-3 text-center text-xs text-slate-500">Indexing: Load → Split → Embed → Store</figcaption>
                  </figure>
                  <figure className="rounded-2xl border border-slate-200 bg-white/60 p-3 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <img
                      src="https://python.langchain.com/assets/images/rag_retrieval_generation-1046a4668d6bb08786ef73c56d4f228a.png"
                      alt="LangChain RAG Retrieval and Generation diagram"
                      className="mx-auto h-auto w-full rounded-xl ring-1 ring-black/5"
                    />
                    <figcaption className="mt-3 text-center text-xs text-slate-500">Retrieval & Generation: Retrieve relevant chunks → Prompt LLM → Answer</figcaption>
                  </figure>
                </div>
              {/* Horizontal divider */}
              <div className="mx-auto mt-8 h-px max-w-[90rem] bg-gradient-to-r from-transparent via-slate-300/40 to-transparent dark:via-slate-700/40" />

                {/* Inline SVG diagram (compact) to complement images */}
                <div className="mt-8 overflow-x-auto">
                  <svg className="mx-auto h-56 w-[56rem] max-w-none" viewBox="0 0 900 230" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.25"/>
                        <stop offset="100%" stopColor="#a855f7" stopOpacity="0.25"/>
                      </linearGradient>
                    </defs>
                    <rect x="10" y="40" width="180" height="60" rx="14" fill="url(#g1)" stroke="#cbd5e1"/>
                    <text x="100" y="75" textAnchor="middle" className="fill-current" fill="#0f172a" fontSize="14">User Query</text>

                    <rect x="220" y="40" width="220" height="60" rx="14" fill="url(#g1)" stroke="#cbd5e1"/>
                    <text x="330" y="68" textAnchor="middle" fill="#0f172a" fontSize="14">Retriever</text>
                    <text x="330" y="88" textAnchor="middle" fill="#64748b" fontSize="12">(k nearest chunks)</text>

                    <rect x="470" y="20" width="180" height="60" rx="14" fill="url(#g1)" stroke="#cbd5e1"/>
                    <text x="560" y="48" textAnchor="middle" fill="#0f172a" fontSize="14">Vector Store</text>

                    <rect x="470" y="110" width="180" height="60" rx="14" fill="url(#g1)" stroke="#cbd5e1"/>
                    <text x="560" y="138" textAnchor="middle" fill="#0f172a" fontSize="14">Embeddings</text>

                    <rect x="680" y="40" width="200" height="60" rx="14" fill="url(#g1)" stroke="#cbd5e1"/>
                    <text x="780" y="68" textAnchor="middle" fill="#0f172a" fontSize="14">LLM</text>

                    <rect x="680" y="130" width="200" height="60" rx="14" fill="url(#g1)" stroke="#cbd5e1"/>
                    <text x="780" y="158" textAnchor="middle" fill="#0f172a" fontSize="14">Answer</text>

                    {/* arrows */}
                    <g stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrow)">
                      <line x1="190" y1="70" x2="220" y2="70" />
                      <line x1="440" y1="70" x2="470" y2="50" />
                      <line x1="440" y1="70" x2="470" y2="140" />
                      <line x1="650" y1="70" x2="680" y2="70" />
                      <line x1="780" y1="100" x2="780" y2="130" />
                    </g>
                    <defs>
                      <marker id="arrow" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
                        <path d="M0,0 L0,6 L9,3 z" fill="#94a3b8" />
                      </marker>
                    </defs>
                  </svg>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur dark:border-slate-800 dark:bg-white/5">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Components</h2>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Indexing Pipeline</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>Load documents via loaders (files, web, APIs).</li>
                      <li>Split into chunks with a text splitter (e.g., RecursiveCharacterTextSplitter).</li>
                      <li>Generate embeddings (e.g., OpenAI, Cohere, local models).</li>
                      <li>Persist to a vector database (FAISS, Pinecone, Chroma, pgvector, etc.).</li>
                      <li>Store metadata (source, page, chunk index) for citation and filtering.</li>
                    </ul>
                  </article>
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Retrieval &amp; Generation</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>Convert the store into a retriever (similarity, MMR; add filters by metadata if needed).</li>
                      <li>For each query, retrieve top-k chunks; optionally re-rank (e.g., CohereRerank) or deduplicate.</li>
                      <li>Compose a prompt with retrieved context and system guidelines (formatting, tone, citations).</li>
                      <li>Call the LLM; stream tokens back to the UI; include sources in the response if available.</li>
                    </ul>
                  </article>
                </div>
              </div>

              {/* Practical implementation guidance */}
              <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur dark:border-slate-800 dark:bg-white/5">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Implementation Guide</h2>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Frontend (Next.js)</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>Pages/Sections: Overview, Architecture, Form.</li>
                      <li>Form tab: toggle File vs URL. Validate input; show loading and error states.</li>
                      <li>POST <code>/api/index</code> to start indexing; show job status/progress (poll <code>/api/index/:jobId</code>).</li>
                      <li>Chat/QA UI (future): input box, streaming response area, source chips with links.</li>
                      <li>Dark-mode friendly, keyboard accessible; optimistic UI for uploads.</li>
                    </ul>
                  </article>
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Backend APIs</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li><strong>POST</strong> <code>/api/index</code>: accepts either a file upload (multipart) or a URL JSON body; returns <code>jobId</code>.</li>
                      <li><strong>GET</strong> <code>/api/index/:jobId</code>: returns job status (pending, processing, complete, failed) and counts (docs, chunks).</li>
                      <li><strong>POST</strong> <code>/api/query</code>: body includes <code>query</code>, optional filters; returns answer, sources, and metadata. Support streaming (SSE/WebSocket).</li>
                      <li><strong>GET</strong> <code>/api/sources/:id</code>: returns original document or a signed URL for download (if allowed).</li>
                    </ul>
                  </article>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Indexing Details</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>Loaders: PDF, HTML, Markdown, DOCX; web loader for URLs; handle rate-limits & retries.</li>
                      <li>Chunking: target 500–1000 tokens with overlap 50–150; store chunk ids and parent doc ids.</li>
                      <li>Embeddings: pick provider; batch requests; persist vectors and metadata.</li>
                      <li>Upserts: deduplicate via content hash; allow re-index of updated docs.</li>
                    </ul>
                  </article>
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Retrieval & Prompting</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>Retrieval: similarity or MMR; k=4–8; optional keyword/BM25 hybrid; metadata filters.</li>
                      <li>Re-ranking (optional): use a cross-encoder to improve top-k ordering.</li>
                      <li>Prompt template: system + user; include concise instructions and citation format.</li>
                      <li>Post-processing: extract citations, highlight snippets, truncate long outputs.</li>
                    </ul>
                  </article>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Data Model</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>Document: id, source, title, mimeType, size, checksum, createdAt, updatedAt.</li>
                      <li>Chunk: id, docId, text, embedding, position, tokens, metadata.</li>
                      <li>Answer: id, query, text, citations: [chunkId → score], createdAt, latency.</li>
                    </ul>
                  </article>
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Ops & Security</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>AuthN/Z for uploads and querying; signed URLs for downloads.</li>
                      <li>PII handling & redaction if needed; content filters for unsafe inputs.</li>
                      <li>Observability: structured logs, metrics (index time, tokens, latency), traces.</li>
                      <li>Eval: use LangSmith to evaluate retrieval quality and answer accuracy.</li>
                    </ul>
                  </article>
                </div>
              </div>

              {/* End-to-end lifecycle */}
              <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur dark:border-slate-800 dark:bg-white/5">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">End-to-end Lifecycle</h2>
                <ol className="mt-6 list-decimal space-y-3 pl-6 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">Ingestion (user action):</span> From the Form tab, user uploads a file or submits a URL.
                    Frontend calls <code>/api/ingest</code>; backend validates and enqueues a background job, returning <code>jobId</code> immediately.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">Indexing (background):</span> Loader → Splitter → Embeddings → VectorStore upsert.
                    Store per-chunk metadata (source, page, position) for citations and filtering.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">Progress feedback:</span> Frontend polls <code>/api/ingest/:jobId</code> or subscribes to <code>/api/ingest/:jobId/stream</code> (SSE/WebSocket) to show percent, processed chunks, and ETA.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">Query ready:</span> Once complete, queries can hit <code>/api/query</code> using the retriever.
                    Answers stream back to the UI with citations.
                  </li>
                  <li>
                    <span className="font-semibold text-slate-900 dark:text-white">Operations & iteration:</span> Capture metrics, errors, token usage; evaluate with LangSmith; iterate on chunking and prompts.
                  </li>
                </ol>
              </div>

              {/* API contracts tailored for Next.js + NestJS */}
              <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur dark:border-slate-800 dark:bg-white/5">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">API Contracts (NestJS backend)</h2>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">POST /api/ingest</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Start an indexing job.</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-xs text-slate-600 dark:text-slate-300">
                      <li>Accepts multipart (<code>file</code>) or JSON (<code>{`{ url: string, namespace?: string, docMetadata?: object, chunkSize?: number, chunkOverlap?: number }`}</code>).</li>
                      <li>Returns <code>{`{ jobId: string }`}</code> immediately.</li>
                    </ul>
                  </article>
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">GET /api/ingest/:jobId</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Job status and progress.</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-xs text-slate-600 dark:text-slate-300">
                      <li>Response: <code>{`{ status: 'pending'|'processing'|'complete'|'failed', processedChunks?: number, totalChunks?: number, percent?: number, errorCode?: string, message?: string }`}</code></li>
                    </ul>
                  </article>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">GET /api/ingest/:jobId/stream</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Server-Sent Events (SSE) for real-time progress updates.</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-xs text-slate-600 dark:text-slate-300">
                      <li>Emits: <code>event: progress</code> with <code>{`{ processedChunks, totalChunks, percent }`}</code>.</li>
                      <li>Final event when status becomes <code>complete</code> or <code>failed</code>.</li>
                    </ul>
                  </article>
                  <div className="hidden md:block" />
                </div>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">POST /api/query</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Query the knowledge base (supports streaming).</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-xs text-slate-600 dark:text-slate-300">
                      <li>Body: <code>{`{ query: string, k?: number, filters?: object, stream?: boolean }`}</code></li>
                      <li>Response (non-stream): <code>{`{ answer: string, sources: Array<{ chunkId: string, score: number, docId: string, url?: string }> }`}</code></li>
                      <li>SSE stream: tokens + optional partial citations.</li>
                    </ul>
                  </article>
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">GET /api/sources/:id</h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Return the original source or a signed download URL.</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-xs text-slate-600 dark:text-slate-300">
                      <li>Use for clickable citations and previews in the UI.</li>
                      <li>Enforce authorization checks.</li>
                    </ul>
                  </article>
                </div>
              </div>

              {/* Jobs, realtime, and UX */}
              <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur dark:border-slate-800 dark:bg-white/5">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Background Jobs, Realtime, and UX</h2>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">NestJS Implementation Notes</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>Use Bull/BullMQ (Redis) for the indexing queue; define a processor for loader/split/embed/upsert steps.</li>
                      <li>Emit progress via queue events; persist progress to a store keyed by <code>jobId</code>.</li>
                      <li>DTOs + Pipes for validation; Interceptors for logging/metrics.</li>
                      <li>Idempotency via checksum (skip if unchanged); retries with exponential backoff.</li>
                    </ul>
                  </article>
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Next.js UI & Realtime</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>After <code>/api/ingest</code>, store <code>jobId</code> and poll <code>/api/ingest/:jobId</code> or open SSE at <code>/api/ingest/:jobId/stream</code>.</li>
                      <li>Show a non-blocking progress banner/toast with percent and ETA; allow cancel if you support it.</li>
                      <li>Enable the chat UI when status becomes <code>complete</code>; otherwise show a disabled state.</li>
                      <li>For answers, render streaming tokens; display source badges that link to <code>/api/sources/:id</code>.</li>
                    </ul>
                  </article>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Errors & Retries</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>Frontend: inline validation (file type/size, URL); backend returns structured <code>code</code> + <code>message</code>.</li>
                      <li>Partial failures: include which files/pages failed; support re-run per document.</li>
                      <li>Circuit-breaker around embedding/LLM providers; fall back if rate-limited.</li>
                    </ul>
                  </article>
                  <article className="rounded-2xl border border-slate-200 bg-white/60 p-5 shadow-sm dark:border-slate-800 dark:bg-white/5">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Security & Operations</h3>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                      <li>AuthN/Z on all endpoints; signed URLs for downloads; per-namespace isolation in the vector DB.</li>
                      <li>PII and malware scanning on uploads; strip active content.</li>
                      <li>Metrics: jobs processed, throughput, token usage, latency; alerts on failures and degraded providers.</li>
                    </ul>
                  </article>
                </div>
              </div>

            </div>
          </section>
        )}

        {activeTab === "form" && (
          <section className="mx-auto mt-12 max-w-3xl">
            <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur sm:p-8 dark:border-slate-800 dark:bg-white/5">
              <h2 className="text-center text-xl font-semibold text-slate-900 dark:text-white">Submit your source</h2>

              {/* Mode toggle */}
              <div className="mt-6 flex justify-center">
                <div className="inline-flex rounded-full border border-slate-200 bg-white/70 p-1 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-white/5">
                  <button
                    type="button"
                    onClick={() => setMode("file")}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 dark:focus-visible:ring-sky-400/40 ${
                      mode === "file"
                        ? "bg-white text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 dark:bg-slate-900/60 dark:text-white dark:ring-slate-700"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    File
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode("url")}
                    className={`rounded-full px-5 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/50 dark:focus-visible:ring-sky-400/40 ${
                      mode === "url"
                        ? "bg-white text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200 dark:bg-slate-900/60 dark:text-white dark:ring-slate-700"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    URL
                  </button>
                </div>
              </div>

              <form className="mx-auto mt-8 space-y-6">
                {mode === "file" ? (
                  <div>
                    <label htmlFor="file" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Upload a file
                    </label>
                    <div className="mt-2 flex items-center justify-center">
                      <label
                        htmlFor="file"
                        className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-10 text-center text-slate-600 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:border-slate-600"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 opacity-70"><path d="M12 16a4 4 0 1 0-4-4 4.005 4.005 0 0 0 4 4Zm6-4a6 6 0 1 1-6-6 6.006 6.006 0 0 1 6 6ZM4 20a8 8 0 1 1 8 8 8.009 8.009 0 0 1-8-8Z"/></svg>
                        <span className="text-sm">Click to choose a file</span>
                        <input id="file" name="file" type="file" className="sr-only" />
                      </label>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="url" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Paste a page URL
                    </label>
                    <input
                      id="url"
                      name="url"
                      type="url"
                      placeholder="https://example.com/page"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none ring-1 ring-black/5 placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-200 dark:border-slate-800 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-500/60 dark:focus:ring-sky-400/20"
                    />
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 dark:bg-sky-500 dark:hover:bg-sky-400"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

        {/* Footer-ish subtle border to mirror Tailwind site rhythm */}
        <div className="mt-16 border-t border-slate-200 pt-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <p>Mike Endsley - POC</p>
        </div>
      </div>
    </main>
  );
};

export default Home;