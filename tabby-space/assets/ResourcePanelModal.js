import { e as createLucideIcon, r as reactExports, j as jsxRuntimeExports, u as useStore, i as prefsStore, w as ACCENTS, S as Search, X, ag as ArrowLeft, A as ArrowRight } from "./newtab.js";
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
function Cross({ open = false }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "aia-cross", "data-open": open, "aria-hidden": "true", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("i", {})
  ] });
}
function Accordion({ id, title, count, note, open, onToggle, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aia-accordion", "data-open": open, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { id: `${id}-button`, type: "button", "aria-expanded": open, "aria-controls": `${id}-content`, onClick: onToggle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "aia-organisation", children: [
        title,
        note && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: note })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "aia-org-count", children: count }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Cross, { open })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: `${id}-content`, role: "region", "aria-labelledby": `${id}-button`, "aria-hidden": !open, className: "aia-disclosure", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aia-disclosure-inner", children }) })
  ] });
}
const VERTEX = `
attribute vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
`;
const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform vec2 uOrigin;
uniform float uTime;
uniform float uIntensity;
uniform float uGrain;
uniform vec3 uLime;
uniform vec3 uLight;

float hash(float n) { return fract(sin(n*127.1+311.7)*43758.5453); }
float filmGrain(vec2 p) {
  return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);
}
mat2 turn(float angle) {
  return mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
}
void main() {
  vec2 point = (gl_FragCoord.xy-uSize*vec2(uOrigin.x,1.0-uOrigin.y))/uSize.y;
  float radius = length(point);
  float total = 0.0;
  vec3 tinted = vec3(0.0);
  mat2 yaw = turn(.36*sin(uTime*.19));
  mat2 roll = turn(uTime*.115);

  // Project sixteen independently moving shafts from a tilted aperture.
  // Each shaft widens away from the origin and changes focus over time.
  for (int i=0; i<16; i++) {
    float id = float(i);
    float seed = hash(id+3.0);
    float theta = id*.3926991 + .18*sin(id*2.3+uTime*.24);
    vec3 axis = vec3(cos(theta),sin(theta),.6*sin(id*1.7+uTime*.14));
    axis.xz = yaw*axis.xz;
    axis.xy = roll*axis.xy;
    vec2 direction = normalize(axis.xy);
    float along = dot(point,direction);
    float across = abs(point.x*direction.y-point.y*direction.x);
    float focus = .66+.34*sin(uTime*.38+id*1.82);
    float spread = mix(.025,.14,seed)*(.65+.55*focus);
    float width = max(.001,abs(along)*spread);
    float profile = exp(-pow(across/width,2.25));
    float emergence = smoothstep(.025,.25+seed*.13,along);
    float reach = 1.0-smoothstep(.75+seed*.6,2.0+seed,along);
    float shoulder = .55+.45*sin(along*2.6+id*.8+uTime*.3);
    float energy = profile*emergence*reach*(.42+.58*focus)*shoulder;
    float pale = smoothstep(.18,.93,.5+.5*sin(id*1.3+along*2.2));
    vec3 tint = mix(uLime,uLight,pale);
    total += energy;
    tinted += tint*energy;
  }

  float noise = filmGrain(gl_FragCoord.xy+floor(uTime*30.0)*vec2(37.0,19.0));
  float alpha = (1.0-exp(-total*1.75*uIntensity))*smoothstep(.02,.16,radius);
  alpha *= mix(1.0,.35+noise*1.3,uGrain);
  gl_FragColor = vec4(tinted/max(total,.0001),clamp(alpha,0.0,.96));
}
`;
const clamp = (value, min, max) => Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : min;
function rgb(value, fallback) {
  let hex = /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value) ? value.slice(1) : fallback.slice(1);
  if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
  return [0, 2, 4].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
}
function AgencyPrismLight({
  color = "#d5f778",
  lightColor = "#ffffed",
  background = "transparent",
  intensity = 0.75,
  speed = 0.3,
  grain = 0.2,
  origin = { x: 0.72, y: 0.44 },
  opacity = 0.7,
  fadeEdges = true,
  quality = "balanced",
  maxFPS = 30,
  motion = "auto",
  paused = false,
  className = "",
  style
}) {
  const host = reactExports.useRef(null);
  const canvas = reactExports.useRef(null);
  const refresh = reactExports.useRef(() => {
  });
  const config = reactExports.useRef({ color, lightColor, intensity, speed, grain, origin, maxFPS, motion, paused });
  reactExports.useEffect(() => {
    config.current = { color, lightColor, intensity, speed, grain, origin, maxFPS, motion, paused };
    refresh.current();
  }, [color, lightColor, intensity, speed, grain, origin.x, origin.y, maxFPS, motion, paused]);
  reactExports.useEffect(() => {
    const element = host.current, surface = canvas.current;
    if (!element || !surface) return;
    let disposed = false, frame = 0, lastFrame = 0, elapsed = 2.4, visible = true, drawnFrames = 0;
    let gl = null;
    let program = null;
    let buffer = null;
    let shaders = [];
    let uniforms = {};
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 759px), (pointer: coarse)");
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
    };
    const showFallback = () => {
      element.dataset.renderer = "fallback";
      element.dataset.motion = "fallback";
      surface.style.opacity = "0";
    };
    const motionState = () => {
      const c = config.current;
      if (!visible || document.hidden) return "offscreen";
      if (c.paused || c.motion === "paused" || clamp(c.speed, 0, 2) === 0) return "paused";
      if (c.motion === "auto" && media.matches) return "reduced";
      return "running";
    };
    const release = () => {
      if (!gl) return;
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
      shaders.forEach((shader) => gl.deleteShader(shader));
      buffer = null;
      program = null;
      shaders = [];
    };
    const draw = () => {
      if (!gl || !program || !surface.width || !surface.height || gl.isContextLost()) return;
      const c = config.current;
      gl.viewport(0, 0, surface.width, surface.height);
      gl.uniform2f(uniforms.uSize, surface.width, surface.height);
      gl.uniform2f(uniforms.uOrigin, clamp(c.origin.x, -0.5, 1.5), clamp(c.origin.y, -0.5, 1.5));
      gl.uniform1f(uniforms.uTime, elapsed);
      gl.uniform1f(uniforms.uIntensity, clamp(c.intensity, 0, 2));
      gl.uniform1f(uniforms.uGrain, clamp(c.grain, 0, 1));
      gl.uniform3fv(uniforms.uLime, rgb(c.color, "#d5f778"));
      gl.uniform3fv(uniforms.uLight, rgb(c.lightColor, "#ffffed"));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      element.dataset.frame = String(++drawnFrames);
      element.dataset.time = elapsed.toFixed(3);
    };
    const tick = (now) => {
      frame = 0;
      if (disposed || !visible || document.hidden || !program || gl?.isContextLost()) return;
      const c = config.current;
      const state = motionState();
      element.dataset.motion = state;
      const animate = state === "running";
      if (!lastFrame || now - lastFrame >= 1e3 / clamp(c.maxFPS, 10, 60)) {
        if (lastFrame && animate) elapsed += Math.min((now - lastFrame) / 1e3, 0.12) * clamp(c.speed, 0, 2);
        lastFrame = now;
        draw();
      }
      if (animate) frame = requestAnimationFrame(tick);
    };
    const schedule = () => {
      stop();
      if (disposed) return;
      if (!program || gl?.isContextLost()) {
        element.dataset.motion = "fallback";
        return;
      }
      element.dataset.motion = motionState();
      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const { width, height } = element.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      const settings = quality === "low" ? { dpr: 1, pixels: 7e5 } : quality === "high" ? { dpr: 2, pixels: 2e6 } : mobile.matches ? { dpr: 1.25, pixels: 7e5 } : { dpr: 1.5, pixels: 12e5 };
      const ratio = Math.min(window.devicePixelRatio || 1, settings.dpr, Math.sqrt(settings.pixels / (width * height)));
      const nextWidth = Math.max(1, Math.round(width * ratio));
      const nextHeight = Math.max(1, Math.round(height * ratio));
      if (surface.width !== nextWidth) surface.width = nextWidth;
      if (surface.height !== nextHeight) surface.height = nextHeight;
      schedule();
    };
    const initialize = () => {
      try {
        gl = surface.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false, depth: false, stencil: false, powerPreference: "low-power" });
        if (!gl) {
          showFallback();
          return;
        }
        const compile = (type, source2) => {
          const shader = gl.createShader(type);
          if (!shader) throw new Error("Shader allocation failed");
          shaders.push(shader);
          gl.shaderSource(shader, source2);
          gl.compileShader(shader);
          if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error("Shader compilation failed");
          return shader;
        };
        program = gl.createProgram();
        if (!program) throw new Error("Program allocation failed");
        gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
        const highPrecision = (gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision ?? 0) > 0;
        const fragment = highPrecision ? FRAGMENT : FRAGMENT.replace("precision highp float;", "precision mediump float;").replace("dot(p,vec2(12.9898,78.233))", "dot(mod(p,128.0),vec2(12.9898,78.233))");
        gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Shader linking failed");
        gl.useProgram(program);
        buffer = gl.createBuffer();
        if (!buffer) throw new Error("Buffer allocation failed");
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const location = gl.getAttribLocation(program, "aPosition");
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
        uniforms = Object.fromEntries(["uSize", "uOrigin", "uTime", "uIntensity", "uGrain", "uLime", "uLight"].map((name) => [name, gl.getUniformLocation(program, name)]));
        element.dataset.renderer = "webgl";
        surface.style.opacity = "1";
        resize();
      } catch {
        release();
        showFallback();
      }
    };
    const lost = (event) => {
      event.preventDefault();
      stop();
      showFallback();
    };
    const restored = () => {
      release();
      initialize();
    };
    surface.addEventListener("webglcontextlost", lost);
    surface.addEventListener("webglcontextrestored", restored);
    media.addEventListener("change", schedule);
    mobile.addEventListener("change", resize);
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("resize", resize);
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    const intersection = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      schedule();
    }, { rootMargin: "100px" });
    intersection.observe(element);
    refresh.current = schedule;
    initialize();
    return () => {
      disposed = true;
      stop();
      refresh.current = () => {
      };
      observer.disconnect();
      intersection.disconnect();
      media.removeEventListener("change", schedule);
      mobile.removeEventListener("change", resize);
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("resize", resize);
      surface.removeEventListener("webglcontextlost", lost);
      surface.removeEventListener("webglcontextrestored", restored);
      release();
    };
  }, [quality]);
  const fade = fadeEdges ? "linear-gradient(to bottom, transparent, #000 16%, #000 80%, transparent)" : void 0;
  const fallbackColor = rgb(color, "#d5f778").map((channel) => Math.round(channel * 255)).join(",");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: host,
      className: `agency-prism-light ${className}`,
      "aria-hidden": "true",
      "data-renderer": "fallback",
      "data-motion": "fallback",
      style: { position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", background, ...style },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "absolute", inset: 0, opacity: clamp(opacity, 0, 1), maskImage: fade, WebkitMaskImage: fade }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "agency-prism-fallback", style: { position: "absolute", inset: 0, opacity: clamp(intensity, 0, 1), background: `radial-gradient(ellipse at ${clamp(origin.x, -0.5, 1.5) * 100}% ${clamp(origin.y, -0.5, 1.5) * 100}%, transparent 12%, rgba(${fallbackColor},.33) 44%, transparent 70%)` } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvas, style: { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `.agency-prism-light[data-renderer="webgl"] > div > .agency-prism-fallback { display: none; }` })
      ]
    }
  );
}
const source = String.raw`
make a edge panel in the ui there will have sections of diffrent things nthee names and uses in short add this links there with proper icons ## 📚 Resource Directory

### 🔌 MCP Servers Directory
#### MCP: AI & Research
- [2slides](https://2slides.com/)
- [AgentOps](https://www.agentops.ai/)
- [AgentQL](https://www.agentql.com/)
- [AgentRPC](https://www.agentrpc.com/)
- [Agentset](https://agentset.ai)
- [Arize Phoenix](https://github.com/Arize-ai/phoenix)
- [Cartesia](https://cartesia.ai/)
- [Chroma](https://www.trychroma.com/)
- [Composio](https://composio.dev)
- [Daytona](https://daytona.io)
- [DeepL](https://deepl.com)
- [Exa](https://exa.ai)
- [Hugging Face](https://huggingface.co) - AI Model Hub #ai #machine-learning #llm #model #open-source
- [Kagi Search](https://kagi.com)
- [Langfuse](https://langfuse.com)
- [Meilisearch](https://www.meilisearch.com/)
- [Milvus](https://milvus.io/)
- [Optuna](https://optuna.org/)
- [Perplexity](https://www.perplexity.ai/)
- [Pinecone](https://www.pinecone.io/)
- [Plus AI](https://plusai.com/)
- [Powerdrill](https://powerdrill.ai/)
- [Qdrant](https://qdrant.tech/)
- [Ragie](https://www.ragie.ai/)
- [Recraft](https://recraft.ai/)
- [Strata](https://strata.ai/)
- [UnifAI](https://unifai.network/)
- [Unstructured](https://unstructured.io/)
- [Verodat](https://verodat.io/)
- [VideoDB Director](https://videodb.io/)
- [VisionAgent MCP](https://github.com/)
- [WaveSpeed](https://wavespeed.ai/)
- [Winston AI](https://gowinston.ai/)
- [Zenable](https://zenable.io/)
- [ZenML](https://www.zenml.io/)
- [Zine](https://zine.ai/)

#### MCP: Development & DevOps
- [ActionKit by Paragon](https://www.useparagon.com/actionkit)
- [Appium MCP Server](https://appium.io)
- [Azure DevOps](https://azure.microsoft.com/en-us/products/devops)
- [Bitrise](https://bitrise.io)
- [Browserbase](https://www.browserbase.com/)
- [BrowserStack](https://www.browserstack.com/)
- [Buildable](https://buildable.dev)
- [Buildkite](https://buildkite.com)
- [CircleCI](https://circleci.com)
- [Docker](https://www.docker.com/)
- [GitHub](https://github.com)
- [GitLab](https://gitlab.com)
- [Heroku](https://www.heroku.com/)
- [Jenkins](https://www.jenkins.io/)
- [JetBrains](https://www.jetbrains.com/)
- [LambdaTest](https://www.lambdatest.com)
- [Netlify](https://www.netlify.com/)
- [Nx](https://nx.dev/)
- [Octopus Deploy](https://octopus.com/)
- [OpsLevel](https://www.opslevel.com/)
- [Playwright](https://playwright.dev/)
- [Pulumi](https://www.pulumi.com/)
- [Render](https://render.com/)
- [Semgrep](https://semgrep.dev/)
- [Shortcut](https://shortcut.com/)
- [Snyk](https://snyk.io/)
- [SonarQube](products/sonarqube/)
- [Storybook](https://storybook.js.org/)
- [Thirdweb](https://thirdweb.com/)
- [Vercel](https://vercel.com/)
- [YepCode](https://yepcode.io/)

#### MCP: Data & Infrastructure
- [Aiven](https://go.aiven.io/mcp-server)
- [Apache Doris](https://doris.apache.org/)
- [Astra DB](https://www.datastax.com/products/datastax-astra)
- [Baserow](https://baserow.io)
- [ClickHouse](https://clickhouse.com/)
- [Cloudflare](https://www.cloudflare.com/)
- [Convex](https://convex.dev)
- [Couchbase](https://www.couchbase.com)
- [Databricks](https://databricks.com)
- [Elasticsearch](https://www.elastic.co/elasticsearch)
- [FalkorDB](https://www.falkordb.com)
- [Firebase](https://firebase.google.com)
- [MariaDB](https://mariadb.org/)
- [MCP Toolbox for Databases](https://github.com/)
- [Memgraph](https://memgraph.com/)
- [MongoDB](https://www.mongodb.com/)
- [MotherDuck](https://motherduck.com/)
- [Neo4j](https://neo4j.com/)
- [Neo4j Agent Memory](https://neo4j.com/)
- [Neon](https://neon.tech/)
- [OceanBase](https://www.oceanbase.com/)
- [Oracle](https://www.oracle.com/database/)
- [Prisma](https://www.prisma.io/)
- [Redis](https://redis.io/)
- [SingleStore](https://www.singlestore.com/)
- [SQL Server](https://www.microsoft.com/en-us/sql-server)
- [TiDB](https://tidbcloud.com/)
- [Tinybird](https://www.tinybird.co/)
- [Upstash](https://upstash.com/)
- [YDB](https://ydb.tech/)
- [YugabyteDB](https://www.yugabyte.com/)

#### MCP: SaaS & Business
- [Adfin](https://www.adfin.com/)
- [Atlassian](https://www.atlassian.com/)
- [Auth0](https://auth0.com)
- [BoldSign](https://boldsign.com/)
- [Box](https://box.com)
- [Cal.com](https://cal.com)
- [Canva](https://canva.com)
- [Chargebee](https://www.chargebee.com)
- [HubSpot](https://www.hubspot.com/)
- [Klaviyo](https://www.klaviyo.com/)
- [Magic Meal Kits](https://make.magicmealkits.com/)
- [Mailgun](https://www.mailgun.com/)
- [Mailjet](https://www.mailjet.com/)
- [Make](https://www.make.com/)
- [Microsoft Business Central](https://www.microsoft.com/en-us/dynamics-365/products/business-central)
- [Microsoft Teams](https://www.microsoft.com/en/microsoft-teams/group-chat-software)
- [Monday.com](https://monday.com/)
- [Mulesoft](https://www.mulesoft.com/)
- [Nango](https://www.nango.dev/)
- [Notion](https://www.notion.so/)
- [Nutrient](https://www.nutrient.io/)
- [ONLYOFFICE DocSpace](https://www.onlyoffice.com/docspace.aspx)
- [PagerDuty](https://www.pagerduty.com/)
- [PandaDoc](https://www.pandadoc.com/)
- [Pipedream](https://pipedream.com/)
- [Routine](https://routine.co/)
- [Rube](https://rube.app/)
- [Secureframe](https://secureframe.com/)
- [Thena](https://www.thena.ai/)
- [Tldv](https://tldv.io/)
- [Todoist](https://todoist.com/)
- [Twilio](https://www.twilio.com/)
- [Unblocked](https://getunblocked.com/)
- [WayStation](https://waystation.ai/)
- [Webflow](https://webflow.com/)
- [WhatsApp Business](https://business.whatsapp.com/)
- [WooCommerce.com](https://woocommerce.com/)
- [WordPress.com](https://wordpress.com/)
- [Xero](https://www.xero.com/)
- [Zapier](https://zapier.com/)

#### MCP: Fintech & E-commerce
- [Airwallex Developer](https://www.airwallex.com/docs/api/)
- [Alpaca](https://alpaca.markets/)
- [AlphaVantage](https://www.alphavantage.co)
- [CoinGecko](https://www.coingecko.com/en/api)
- [Flutterwave](https://flutterwave.com)
- [MCP for WooCommerce](https://wordpress.org/plugins/mcp-for-woocommerce/)
- [Mercado Libre](https://www.mercadolibre.com/)
- [Mercado Pago](https://www.mercadopago.com/)
- [Paddle](https://www.paddle.com/)
- [PayPal](https://www.paypal.com/)
- [Qonto](https://qonto.com/)
- [QuantConnect](https://www.quantconnect.com/)
- [Ramp](https://ramp.com/)
- [Razorpay](https://razorpay.com/)
- [Token Metrics](https://www.tokenmetrics.com/)
- [Trade Agent](https://thetradeagent.ai/)
- [Twelve Data](https://twelvedata.com/)
- [VCAgents](https://vcagents.ai/)
- [Verbwire](https://verbwire.com/)

#### MCP: Utilities & Monitoring
- [Anytype](https://anytype.io)
- [Apify](https://apify.com)
- [Aqara MCP Server](https://www.aqara.com/)
- [Baidu Map](https://lbsyun.baidu.com/)
- [BrightData](https://brightdata.com)
- [Burp Suite](https://portswigger.net/burp)
- [Cloudinary](https://cloudinary.com)
- [Codacy](https://www.codacy.com)
- [ConfigCat](https://configcat.com)
- [CrowdStrike Falcon](https://www.crowdstrike.com/)
- [Datawrapper](https://www.datawrapper.de)
- [DevCycle](https://devcycle.com)
- [DevExpress](https://www.devexpress.com)
- [Endor Labs](https://endorlabs.com)
- [ESP RainMaker](https://rainmaker.espressif.com/)
- [Homebrew](https://brew.sh)
- [Last9](https://last9.io)
- [MCP Discovery](https://github.com/)
- [Memalot](https://github.com/)
- [Metoro](https://metoro.io/)
- [Microsoft Clarity](https://clarity.microsoft.com/)
- [Microsoft Learn Docs](https://learn.microsoft.com/)
- [Microsoft Dataverse](https://www.microsoft.com/en-us/power-platform/products/dataverse)
- [Mixpanel](https://mixpanel.com/)
- [Mobb](https://vibe.mobb.ai/)
- [Momento](https://www.gomomento.com/)
- [Multiplayer](https://www.multiplayer.app/)
- [NanoVMs](https://nanovms.com/)
- [OlaMaps](https://www.olamaps.io/)
- [Olostep](https://olostep.com/)
- [OP.GG](https://www.op.gg/)
- [OpenMetadata](https://open-metadata.org/)
- [OpenSearch](https://opensearch.org/)
- [Orshot](https://orshot.com/)
- [Oxylabs](https://oxylabs.io/)
- [PaddleOCR](https://www.paddleocr.ai/)
- [Paper](https://paper.trade/)
- [PostHog](https://posthog.com/)
- [Postman API](https://www.postman.com/)
- [Probe.dev](https://probe.dev/)
- [PubNub](https://www.pubnub.com/)
- [Pure.md](https://pure.md/)
- [Put.io](https://put.io/)
- [Roblox Studio](https://create.roblox.com/)
- [SafeLine](https://safepoint.cloud/landing/safeline)
- [ScrAPI](https://scrapi.tech/)
- [ScreenshotOne](https://screenshotone.com/)
- [Stack Overflow](https://stackoverflow.com/)
- [TextArtTools](https://textarttools.com/)
- [TextIn](https://www.textin.com/)
- [ThingsBoard](https://thingsboard.io/)
- [ThinQ Connect](https://www.lg.com/)
- [ThoughtSpot](https://thoughtspot.com/)
- [Tianji](https://tianji.msgbyte.com/)
- [TomTom-MCP](https://www.tomtom.com/)
- [TCSAS](https://www.tencentcloud.com/products/tcsas)
- [Uno Platform](https://platform.uno/)
- [UUV](https://e2e-test-quest.github.io/uuv/)
- [Vaadin](https://vaadin.com/)
- [Vantage](https://www.vantage.sh/)
- [VariFlight](https://www.variflight.com/)
- [Vectorize](https://vectorize.io/)
- [VictoriaLogs](https://docs.victoriametrics.com/victorialogs/)
- [VictoriaMetrics](https://victoriametrics.com/)
- [VictoriaTraces](https://docs.victoriametrics.com/victoriatraces/)
- [Vizro](https://vizro.readthedocs.io/)
- [WebScraping.AI](https://webscraping.ai/)
- [Yeelight MCP Server](https://github.com/Yeelight/yeelight-iot-mcp)
- [ZettelkastenSpace](https://www.zettelkasten.space/)
- [ZIZAI Recruitment](https://zizai.work/)

### 🤖 AI & Prompt Resources
#### AI Chatbots
- [DeepSeek](https://chat.deepseek.com)
- [Google AI Studio](https://a studio.google.com)
- [Z.ai](https://chat.z.ai)
- [Qwen Chat](https://chat.qwen.ai)
- [Gemini](https://gemini.google.com)
- [Kimi](https://kimi.moonshot.cn)
- [Meta AI](https://www.meta.ai)
- [ERNIE Bot](https://yiyan.baidu.com)
- [MiMo Studio](https://mimo.com/studio)
- [Grok](https://grok.com)
- [Microsoft Copilot](https://copilot.microsoft.com)
- [Claude](https://claude.ai)
- [MiniMax AI](https://www.minimax.io)
- [Mistral AI Chat](https://chat.mistral.ai)
- [AI2 Playground](https://playground.allenai.org)
- [LongCat AI](https://longcat.chat)
- [Cohere](https://cohere.com/chat)
- [Solar AI](https://solar.llmverse.ai)
- [StepFun](https://platform.stepfun.com)
- [Sarvam AI](https://sarvam.ai)
- [Reka AI](https://reka.ai)
- [Inception Chat](https://chat.inceptionlabs.ai)

#### Multiple Model Platforms
- [ISH](https://ish.ai)
- [Woozlit](https://woozlit.com)
- [LMSYS Chatbot Arena](https://chat.lmsys.org)
- [Pollinations AI](https://pollinations.ai)
- [NVIDIA NIM](https://build.nvidia.com/explore/discover)
- [Together AI](https://www.together.ai)
- [Element AI Flash](https://flash.elementai.com)
- [Indic LLM Arena](https://arena.sarvam.ai)
- [Cerebras Chat](https://inference.cerebras.ai)
- [Groq](https://groq.com)
- [Dolphin Chat](https://dolphin.chat)

#### AI Search & Research Tools
- [NotebookLM](https://notebooklm.google.com)
- [Google AI Mode](https://www.google.com/search/about/ai-overviews/)
- [Ask Brave](https://search.brave.com)
- [Perplexity AI](https://www.perplexity.ai)
- [iAsk AI](https://iask.ai)
- [Exa](https://exa.ai)
- [AlphaXiv](https://alphaxiv.org)
- [SciSpace](https://typeset.io)
- [Elicit](https://elicit.com)
- [PrivateGPT](https://privategpt.io)
- [Onyx](https://www.onyx.app)
- [DocsGPT](https://docsgpt.arc53.com)

#### Image Generation
- [Google Flow](https://labs.google/fx/tools/flow)
- [Bing Create](https://www.bing.com/images/create)
- [Dreamina](https://dreamina.capcut.com)
- [PixVerse](https://pixverse.ai)
- [Recraft](https://www.recraft.ai)
- [Mage Space](https://www.mage.space)
- [Civitai](https://civitai.com)
- [ComfyUI](https://www.comfy.org)
- [Fooocus](https://github.com/lllyasviel/Fooocus)
- [Automatic1111 WebUI](https://github.com/AUTOMATIC1111/stable-diffusion-webui)

#### Video Generation
- [Google Flow](https://labs.google/fx/tools/flow)
- [GeminiGen AI](https://geminigen.ai)
- [Wan AI](https://wan.video)
- [Hunyuan Video](https://video.hunyuan.tencent.com)
- [Genmo](https://genmo.ai)
- [FramePack](https://framepack.co)
- [Pinokio](https://pinokio.computer)

#### Audio & Music Generation
- [Suno](https://suno.com) - AI Music Generation #music #ai #audio #audio-production
- [MusicFX](https://labs.google/fx/tools/music-fx) - AI Music Generation #music #ai #audio
- [Stable Audio](https://stableaudio.com)
- [MusicGen](https://huggingface.co/spaces/facebook/MusicGen)
- [Mubert](https://mubert.com)
- [AIVA](https://www.aiva.ai)

#### Text-to-Speech & Voice AI
- [ElevenLabs](https://elevenlabs.io)
- [FakeYou](https://fakeyou.com)
- [Bark](https://github.com/suno-ai/bark)
- [GPT-SoVITS](https://github.com/RVC-Boss/GPT-SoVITS)
- [Fish Audio](https://fish.audio)
- [Hume AI](https://www.hume.ai)

#### AI Coding Tools
- [tldraw computer](https://computer.tldraw.com)
- [LLM CLI](https://llm.datasette.io)
- [LightSession](https://github.com/blankanswer/lightsession)
- [screenpipe](https://screenpi.pe)
- [Privatiser](https://privatiser.app)

#### AI Coding Tools
- [Cursor](https://cursor.com)
- [Windsurf](https://windsurf.com)
- [Cline](https://cline.bot)
- [Roo Code](https://roocode.com)
- [OpenHands](https://github.com/All-Hands-AI/OpenHands)
- [Continue](https://continue.dev)
- [Aider](https://aider.chat)
- [OpenCode](https://opencode.ai)
- [Gemini CLI](https://github.com/google-gemini/gemini-cli)
- [Bolt.new](https://bolt.new)
- [v0](https://v0.dev)
- [Websim](https://websim.ai)
- [Perchance](https://perchance.org)
- [AnyCoder](https://anycoder.ai)
- [CodeRabbit](https://coderabbit.ai)
- [GitWit](https://gitwit.dev)
`;
const githubRepositorySource = String.raw`
# 🌟 280+ Ultimate Open-Source Repositories: The Developer's Curated Guide [2026] --- 🚀 (Curated by Category)

[![GitHub stars](https://img.shields.io/github/stars/md8-habibullah/top-github-repos-list?style=social)](https://github.com/md8-habibullah/top-github-repos-list/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/md8-habibullah/top-github-repos-list?style=social)](https://github.com/md8-habibullah/top-github-repos-list/network/members)
[![GitHub watchers](https://img.shields.io/github/watchers/md8-habibullah/top-github-repos-list?style=social)](https://github.com/md8-habibullah/top-github-repos-list/watchers)
[![GitHub last commit](https://img.shields.io/github/last-commit/md8-habibullah/top-github-repos-list)](https://github.com/md8-habibullah/top-github-repos-list/commits/main)
[![Contributions welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg?style=flat)](CONTRIBUTING.md)

> **The ultimate curated collection of 280+ high-impact open-source repositories for AI/LLM, Web Dev, DevOps, Cloud Native, and Security. Updated for 2026.**

> **A curated, categorized, and regularly updated list of must-see open source repositories for developers, students, and tech enthusiasts.**

> **🚀 Established in 2024 | Continuously Maintained | Heavy AI/LLM & DevOps Focus**

---

## 📍 Table of Contents

* [🚀 Roadmaps & Learning Paths](#-roadmaps--learning-paths)
* [🤖 AI & LLM Engineering](#-ai--llm-engineering-the-new-essential)
    * [🎯 LLM Runtimes & Local Inference](#-llm-runtimes--local-inference)
    * [🛠️ LLM Application Frameworks](#-llm-application-frameworks-build-products)
    * [🧠 Model Fine-Tuning & Training](#-model-fine-tuning--training)
    * [🤖 AI Agents & Automation](#-ai-agents--automation)
    * [💬 AI Chat, RAG & Vector Databases](#-ai-chat-rag--vector-databases)
    * [🎨 Open-Source LLMs & Models](#-open-source-llms--models)
* [🔧 AI Development Frameworks & Tools](#-ai-development-frameworks--tools)
* [🌐 Web Development](#-web-development)
* [📱 Mobile Development](#-mobile-development)
* [👨‍💻 Programming Languages & Algorithms](#-programming-languages--algorithms)
* [🧪 Data Science & Machine Learning](#-data-science--machine-learning)
* [⚙️ Advanced DevOps & Cloud Native](#-advanced-devops--cloud-native-infrastructure-️)
* [🚀 Modern Deployment & Container Orchestration](#-modern-deployment--container-orchestration)
* [🛡️ Cybersecurity & Pentesting](#-cybersecurity--pentesting-your-specialty)
    * [🎮 Command & Control (C2)](#-command--control-c2--remote-access)
    * [🤖 Botnets & AI Red Teaming](#-botnets-agents--ai-red-teaming)
    * [📡 Network Monitoring & Recon](#-network-monitoring--hidden-recon)
    * [🕵️ Advanced OSINT & Leaks](#-advanced-osint--data-leaks)
    * [💣 Exploitation & Payloads](#-exploitation--payload-heavies)
* [🏗️ System Design & Architecture](#-system-design--architecture)
* [📚 Awesome Lists & Resources](#-awesome-lists--resources)
* [🛠️ Developer Tools & Utilities](#-developer-tools--utilities)
* [🏆 GitHub Profile & Achievements](#-github-profile--achievement-showcases)
* [🎨 Themes & Customizations](#-themes--customizations)
* [🎨 Design, Frontend & UX](#-design-frontend--ux)
* [📊 Visualization & Data](#-visualization-data--charts)
* [💼 Job Search & Career](#-job-search--career)
* [🗃️ Miscellaneous / General](#-miscellaneous--general)
* [💬 Chat & Messaging Platforms](#-top-open-source-chat--workspace-messaging-platforms)
* [🐧 Linux & Command Line Tools](#-linux--command-line-tools)
    * [🎓 Mastering Fundamentals](#-mastering-the-fundamentals)
    * [🚀 Modern Unix Power Tools](#-modern-unix-power-tools-rust-powered)
* [🐚 Shell Customization & Terminal](#-shell-customization--terminal-experience)
    * [💻 Terminal Emulators](#-terminal-emulators-the-high-performance-tier)
    * [🔧 Shell Frameworks](#-shell-frameworks--prompt-enhancements)
    * [🖼️ Aesthetics & Info](#-terminal-information--aesthetics)
* [🚀 Explore Further](#-want-more-explore-further)
* [🤝 Contributing](#-contributing)
* [📣 Share This List](#-share-this-list)

---

## 🚀 Roadmaps & Learning Paths

- [developer-roadmap](https://github.com/kamranahmedse/developer-roadmap) - Interactive roadmaps, guides and paths for developers.
- [project-based-learning](https://github.com/practical-tutorials/project-based-learning) - Learn programming by building projects.
- [coding-interview-university](https://github.com/jwasham/coding-interview-university) - Mega study plan for coding interviews.
- [system-design-primer](https://github.com/donnemartin/system-design-primer) - Learn how to design large-scale systems.
- [tech-interview-handbook](https://github.com/yangshun/tech-interview-handbook) - Essential tech interview preparation.
- [interview-prep](https://github.com/sudheerj/interview-prep) - Everything you need to nail your tech interviews.
- [public-apis](https://github.com/public-apis/public-apis) - List of free public APIs for development.
- [Machine-Learning-Roadmap](https://github.com/dair-ai/Machine-Learning-Roadmap) - Roadmap to becoming a machine learning expert.
- [frontend-dev-bookmarks](https://github.com/dypsilon/frontend-dev-bookmarks) - Frontend development resources and best practices.
- [web-developer-resources](https://github.com/markodenic/web-development-resources) - Comprehensive web development resources.
- [data-science-resources](https://github.com/krzjoa/data-science-resources) - Data science learning path and resources.
- [free-programming-books](https://github.com/EbookFoundation/free-programming-books) - Free programming books for all languages and platforms.

---

## 🤖 AI & LLM Engineering (The "New" Essential)

This is currently the most starred category on GitHub.

### 🎯 LLM Runtimes & Local Inference

* [Ollama](https://github.com/ollama/ollama) - Run large language models (Llama 3.2, Mistral) locally. #ai #llm #ollama #local-llm #desktop
* [Hugging Face Transformers](https://github.com/huggingface/transformers) - State-of-the-art machine learning for Pytorch, TensorFlow, and JAX.
* [LM Studio](https://github.com/lmstudio-ai/lms) - Desktop app to discover, download, and run local LLMs with a beautiful UI. #ai #llm #local-llm #ollama-alternative #desktop
* [GPT4All](https://github.com/nomic-ai/gpt4all) - Run open-source LLMs offline on your machine (no internet, privacy-first).
* [vLLM](https://github.com/vllm-project/vllm) - High-throughput LLM inference and serving engine.
* [text-generation-webui](https://github.com/oobabooga/text-generation-webui) - A Gradio web UI for running LLMs with advanced sampling and tuning options.
* [LocalAI](https://github.com/mudler/LocalAI) - OpenAI API-compatible local inference engine supporting multiple models.

### 🛠️ LLM Application Frameworks (Build Products)

* [LangChain](https://github.com/langchain-ai/langchain) - The standard framework for building LLM-powered applications. #ai #llm #langchain #framework #agent #python
* [LlamaIndex](https://github.com/run-llama/llama_index) - Data indexing and retrieval framework for LLMs; query your documents with AI. #ai #llm #llamaindex #rag #retrieval
* [LangGraph](https://github.com/langchain-ai/langgraph) - Build resilient, multi-step AI applications with state management and human-in-the-loop.
* [CrewAI](https://github.com/crewAIInc/crewAI) - AI agent orchestration framework for building collaborative AI teams.
* [AutoGen](https://github.com/microsoft/autogen) - Multi-agent conversation framework for building complex AI workflows.
* [Dify](https://github.com/langgenius/dify) - Open-source platform for building and deploying LLM apps visually.
* [Vercel AI SDK](https://github.com/vercel/ai) - Build AI applications with JavaScript/TypeScript, supporting multiple AI providers.
* [Semantic Kernel](https://github.com/microsoft/semantic-kernel) - Microsoft's SDK for combining LLMs with conventional code and plugins.

### 🧠 Model Fine-Tuning & Training

* [Hugging Face PEFT](https://github.com/huggingface/peft) - Parameter-efficient fine-tuning (LoRA, QLoRA, etc.) for LLMs.
* [Unsloth](https://github.com/unslothai/unsloth) - 2-5x faster LLM fine-tuning with dramatically lower memory use.
* [Axolotl](https://github.com/axolotl-ai-cloud/axolotl) - Simplified, config-driven fine-tuning framework for open-source LLMs.
* [TRL (Transformer Reinforcement Learning)](https://github.com/huggingface/trl) - Tools for RLHF-style post-training of language models.
* [LitGPT](https://github.com/Lightning-AI/litgpt) - Hackable implementation of open-source LLMs with training and inference.

### 🤖 AI Agents & Automation

* [Claude Code](https://github.com/anthropics/claude-code) - Agentic coding tool that lives in your terminal and understands your entire codebase.
* [OpenClaw](https://github.com/openclaw/openclaw) - Self-hosted personal AI agent that runs across WhatsApp, Telegram, Slack, Discord and more.
* [Hermes Agent](https://github.com/NousResearch/hermes-agent) - Self-improving AI agent by Nous Research with persistent memory and self-distilled skills.
* [Browser-use](https://github.com/browser-use/browser-use) - Open-source AI for web automation (letting AI "use" the browser).
* [Aider](https://github.com/Aider-AI/aider) - AI pair programming in your terminal.
* [Dorothy](https://github.com/Charlie85270/Dorothy) - Open-source desktop app to orchestrate multiple AI CLI agents simultaneously with automations and Kanban management.
* [GPT Researcher](https://github.com/assafelovic/gpt-researcher) - Autonomous research agent that conducts online research and compiles reports.
* [Open Interpreter](https://github.com/OpenInterpreter/open-interpreter) - Natural language interface for letting an LLM run code on your computer.

### 💬 AI Chat, RAG & Vector Databases

* [Open WebUI](https://github.com/open-webui/open-webui) - ChatGPT-like self-hosted web UI for Ollama and OpenAI-compatible APIs. #ai #llm #open-webui #ollama #chatgpt-alternative #self-hosted
* [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) - Private, self-hosted ChatGPT alternative with full document support (RAG). #ai #llm #anythingllm #chatgpt-alternative #rag #self-hosted
* [Quivr](https://github.com/QuivrHQ/quivr) - Personal productivity assistant that lets you chat with your files and knowledge base.
* [Flowise](https://github.com/FlowiseAI/Flowise) - Drag-and-drop visual builder for LLM applications and agent workflows. #ai #llm #flowise #rag #agent #workflow
* [Chroma](https://github.com/chroma-core/chroma) - AI-native embedding/vector database for building RAG and semantic search.
* [Weaviate](https://github.com/weaviate/weaviate) - Open-source vector database for ML-powered search and similarity.
* [Milvus](https://github.com/milvus-io/milvus) - High-performance vector database built for large-scale AI applications.

### 🎨 Open-Source LLMs & Models

* [Llama](https://github.com/meta-llama/llama-models) - Meta's open-weight LLM family (Llama 3.x and beyond).
* [Mistral Common](https://github.com/mistralai/mistral-common) - Official tokenization/formatting library for Mistral AI's open models.
* [Stable Diffusion](https://github.com/CompVis/stable-diffusion) - Open-source text-to-image generation model. #ai #ai-art #stable-diffusion #image-generation #machine-learning
* [Whisper](https://github.com/openai/whisper) - Open-source speech recognition (speech-to-text) model by OpenAI.

---

## 🔧 AI Development Frameworks & Tools

* [OpenAI Cookbook](https://github.com/openai/openai-cookbook) - Examples and guides for using the OpenAI API. #ai #llm #openai #api #cookbook #programming
* [Anthropic Cookbook](https://github.com/anthropics/anthropic-cookbook) - Examples and best practices for building with Claude.
* [Guidance](https://github.com/guidance-ai/guidance) - Control language model generation with an intuitive, constrained syntax.
* [Instructor](https://github.com/567-labs/instructor) - Structured, typed output from LLMs with automatic validation.
* [Pydantic AI](https://github.com/pydantic/pydantic-ai) - Type-safe agent framework built on Pydantic.

---

## 🌐 Web Development

- [shadcn/ui](https://github.com/shadcn-ui/ui) - Beautifully designed components built with Radix UI and Tailwind CSS.
- [Lucide](https://github.com/lucide-icons/lucide) - Beautiful & consistent icons, a community fork of Feather Icons.
- [T3 Stack](https://github.com/t3-oss/create-t3-app) - The best way to start a full-stack, typesafe Next.js app.
- [Directus](https://github.com/directus/directus) - The modern data platform that turns any SQL database into an API and Admin UI.
- [freeCodeCamp](https://github.com/freeCodeCamp/freeCodeCamp) - Learn to code for free.
- [30-seconds-of-code](https://github.com/30-seconds/30-seconds-of-code) - Short JavaScript code snippets.
- [javascript-algorithms](https://github.com/trekhleb/javascript-algorithms) - Algorithms and data structures in JS.
- [react](https://github.com/facebook/react) - The library for web and native user interfaces.
- [vue](https://github.com/vuejs/vue) - The progressive JavaScript framework.
- [angular](https://github.com/angular/angular) - One framework, mobile & desktop.
- [next.js](https://github.com/vercel/next.js) - The React framework for production.
- [nuxt](https://github.com/nuxt/nuxt) - The Intuitive Vue Framework.
- [awesome-react](https://github.com/enaqx/awesome-react) - Curated list of React resources.
- [awesome-vue](https://github.com/vuejs/awesome-vue) - Curated resources for Vue.js devs.
- [nodebestpractices](https://github.com/goldbergyoni/nodebestpractices) - Node.js best practices.
- [storybook](https://github.com/storybookjs/storybook) - UI component explorer for frontend devs.
- [css-protips](https://github.com/AllThingsSmitty/css-protips) - Tips to improve your CSS skills.
- [awesome-tailwindcss](https://github.com/aniftyco/awesome-tailwindcss) - Resources for Tailwind CSS.
- [md8-habibullah/jsdelivr](https://github.com/md8-habibullah/jsdelivr) - A free CDN for open source, npm, GitHub, and more.

---

## 📱 Mobile Development

- [React-Native](https://github.com/facebook/react-native) - Build native apps using React.
- [Flutter](https://github.com/flutter/flutter) - Beautiful native apps in record time.
- [React-Native-Apps](https://github.com/ReactNativeNews/React-Native-Apps) - Curated list of open source React Native apps.
- [android-architecture](https://github.com/googlesamples/android-architecture) - Android app architecture samples.
- [awesome-flutter](https://github.com/Solido/awesome-flutter) - Curated Flutter libraries, tools, tutorials.
- [awesome-android-ui](https://github.com/wasabeef/awesome-android-ui) - Android UI libraries.

---

## 👨‍💻 Programming Languages & Algorithms

- [TheAlgorithms/Python](https://github.com/TheAlgorithms/Python) - All Algorithms implemented in Python.
- [TheAlgorithms/Java](https://github.com/TheAlgorithms/Java) - All Algorithms implemented in Java.
- [TheAlgorithms/C-Plus-Plus](https://github.com/TheAlgorithms/C-Plus-Plus) - All Algorithms implemented in C++.
- [awesome-python](https://github.com/vinta/awesome-python) - Curated list of awesome Python frameworks, libraries, and software.
- [awesome-go](https://github.com/avelino/awesome-go) - Curated list of Go frameworks, libraries, and software.
- [You-Dont-Know-JS](https://github.com/getify/You-Dont-Know-JS) - Book series diving deep into JS core mechanisms.
- [rust](https://github.com/rust-lang/rust) - Empowering everyone to build reliable and efficient software.
- [awesome-rust](https://github.com/rust-unofficial/awesome-rust) - Curated Rust libraries and resources.
- [python-patterns](https://github.com/faif/python-patterns) - Patterns in Python.
- [awesome-cpp](https://github.com/fffaraz/awesome-cpp) - C++ resources and libraries.
- [awesome-java](https://github.com/akullpp/awesome-java) - Curated list of Java frameworks/libraries.
- [awesome-typescript](https://github.com/dzharii/awesome-typescript) - TypeScript resources and tools.

---

## 🧪 Data Science & Machine Learning

- [tensorflow](https://github.com/tensorflow/tensorflow) - Open Source Machine Learning Framework.
- [pytorch](https://github.com/pytorch/pytorch) - Tensors and Dynamic neural networks in Python with strong GPU acceleration.
- [scikit-learn](https://github.com/scikit-learn/scikit-learn) - Machine Learning in Python.
- [fastai](https://github.com/fastai/fastai) - High-level framework for fast, accurate deep learning.
- [pandas](https://github.com/pandas-dev/pandas) - Data analysis library for Python.
- [awesome-machine-learning](https://github.com/josephmisiti/awesome-machine-learning) - Curated machine learning resources.
- [Data-Science-For-Beginners](https://github.com/microsoft/Data-Science-For-Beginners) - 10 weeks, 20 lessons, Data Science for all!
- [data-science-interviews](https://github.com/alexeygrigorev/data-science-interviews) - Data science interview questions and answers.
- [awesome-deep-learning](https://github.com/ChristosChristofidis/awesome-deep-learning) - Deep learning resources.
- [awesome-data-science](https://github.com/academic/awesome-datascience) - Data science resources.
- [awesome-nlp](https://github.com/keon/awesome-nlp) - Natural Language Processing resources.
- [awesome-ai](https://github.com/huaweinoah/awesome-ai) - Artificial Intelligence resources.

---

## ⚙️ Advanced DevOps & Cloud Native Infrastructure ☁️

- [free-for-dev](https://github.com/ripienaar/free-for-dev) - List of free services for developers.
- [devops-exercises](https://github.com/bregman-arie/devops-exercises) - DevOps and SRE interview questions and exercises.
- [kubernetes](https://github.com/kubernetes/kubernetes) - Production-Grade Container Scheduling and Management.
- [docker](https://github.com/docker/docker-ce) - Docker Community Edition.
- [awesome-devops](https://github.com/iamdevop/awesome-devops) - Curated DevOps resources.
- [ansible](https://github.com/ansible/ansible) - Ansible is a radically simple IT automation platform.
- [terraform](https://github.com/hashicorp/terraform) - Infrastructure as Code.
- [awesome-docker](https://github.com/veggiemonk/awesome-docker) - A curated list of Docker resources.
- [prometheus](https://github.com/prometheus/prometheus) - Monitoring system & time series database.
- [awesome-kubernetes](https://github.com/ramitsurana/awesome-kubernetes) - Kubernetes curated resources.
- [awesome-ciandcd](https://github.com/cicdops/awesome-ciandcd) - CI/CD resources and tools.
- [awesome-terraform](https://github.com/shuaibiyy/awesome-terraform) - Curated list for Terraform.
- [md8-habibullah/ansible](https://github.com/md8-habibullah/ansible) - Ansible playbooks, guides, and resources.
- [Coolify](https://github.com/coollabsio/coolify) - An open-source, self-hosted alternative to Heroku/Netlify/Vercel.
- [Argo CD](https://github.com/argoproj/argo-cd) - Declarative, GitOps continuous delivery tool for Kubernetes.
- [LocalStack](https://github.com/localstack/localstack) - A fully functional local AWS cloud stack.
- [Grafana](https://github.com/grafana/grafana) - The open observability platform for analytics and monitoring.
- [Pulumi](https://github.com/pulumi/pulumi) - Infrastructure as Code using real programming languages (TS, Python, Go).

---

## 🚀 Modern Deployment & Container Orchestration

Next-gen self-hosted PaaS alternatives to Heroku, Vercel, and Netlify, plus modern container tooling.

* [Dokploy](https://github.com/Dokploy/dokploy) - Simple, modern, self-hosted PaaS. Deploy Node, Python, Docker apps with zero configuration.
* [CapRover](https://github.com/caprover/caprover) - Self-hosted PaaS with a one-click app installer and easy Docker deployment.
* [Hoppscotch](https://github.com/hoppscotch/hoppscotch) - Open-source API development ecosystem, an alternative to Postman/Insomnia.
* [Nomad](https://github.com/hashicorp/nomad) - Flexible, simple workload orchestrator (an alternative to Kubernetes).
* [Docker Compose](https://github.com/docker/compose) - Define and run multi-container Docker applications.
* [Podman](https://github.com/containers/podman) - Daemonless OCI container engine, a drop-in Docker alternative.
* [Buildah](https://github.com/containers/buildah) - Build OCI container images without needing a running daemon.
* [Dive](https://github.com/wagoodman/dive) - Explore Docker image layers and discover ways to shrink image size.
* [Flux CD](https://github.com/fluxcd/flux2) - GitOps toolkit for declarative, continuous delivery on Kubernetes.

---

## 🛡️ Cybersecurity & Pentesting (Your Specialty)

As a Security Engineer, these tools are for authorized penetration testing, research, and infrastructure hardening only.

* [OWASP Top 10](https://github.com/OWASP/Top10) - The standard awareness document for developers and web application security.
* [Gitleaks](https://github.com/gitleaks/gitleaks) - Scan git repos for secrets like passwords, API keys, and tokens.
* [SQLMap](https://github.com/sqlmapproject/sqlmap) - Automatic SQL injection and database takeover tool.
* [Sherlock](https://github.com/sherlock-project/sherlock) - Hunt down social media accounts by username across social networks.
* [PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings) - A list of useful payloads and bypasses for Web Application Security.

### 🎮 Command & Control (C2) & Remote Access

* [Sliver](https://github.com/BishopFox/sliver) - A powerful, cross-platform, open-source C2 framework (the best open-source alternative to Cobalt Strike).
* [Evil-WinRM](https://github.com/Hackplayers/evil-winrm) - The ultimate shell for hacking Windows; features lateral movement, file transfer, and memory execution.
* [NetExec](https://github.com/Pennyw0rth/NetExec) - The successor to CrackMapExec; a multi-tool for automated network assessment and credential harvesting.
* [Havoc](https://github.com/HavocFramework/Havoc) - A modern, malleable post-exploitation command and control framework.

### 🤖 Botnets, Agents & AI Red Teaming

* [DeepTeam](https://github.com/confident-ai/deepteam) - LLM Red Teaming framework to simulate jailbreaks and prompt injections on AI agents.
* [Mirai (Research)](https://github.com/jgamblin/Mirai-Source-Code) - The infamous IoT botnet source code (for research and defense signature building).
* [Cai-Framework](https://github.com/aliasrobotics/cai) - Cybersecurity AI framework for building autonomous agents that discover and exploit vulnerabilities.
* [Honeymap](https://www.google.com/search?q=https://github.com/DinoTools/honeymap) - Real-time visualization of world-wide honeypot attacks (see the "botnet" in action).

### 📡 Network Monitoring & Hidden Recon

* [Bettercap](https://github.com/bettercap/bettercap) - The "Swiss Army Knife" for 802.11, BLE, and Ethernet reconnaissance and MITM attacks.
* [RustScan](https://github.com/RustScan/RustScan) - A modern port scanner that can scan 65k ports in 3 seconds; designed for speed and scriptability.
* [Zabbix](https://github.com/zabbix/zabbix) - Enterprise-grade monitoring that can track thousands of devices as a distributed "monitoring net."
* [Netdata](https://github.com/netdata/netdata) - Per-second, real-time health and performance monitoring for entire distributed clusters.

### 🕵️ Advanced OSINT & Data Leaks

* [SpiderFoot](https://github.com/smicallef/spiderfoot) - Automates OSINT collection from over 100 public data sources for threat intelligence.
* [Gitleaks](https://github.com/gitleaks/gitleaks) - Scan every commit in your history to find leaked API keys, tokens, and secrets.
* [Mary-SUE](https://www.google.com/search?q=https://github.com/md8-habibullah/Mary-SUE) - *(Your Tool/Reference)* - Specialized script for harvesting username-linked data across platforms.
* [Ciphey](https://github.com/Ciphey/Ciphey) - Fully automated decryption tool that uses AI and Natural Language Processing to crack unknown encryptions.

### 💣 Exploitation & Payload Heavies

* [Metasploit Framework](https://github.com/rapid7/metasploit-framework) - The world's most used penetration testing software.
* [PayloadsAllTheThings](https://github.com/swisskyrepo/PayloadsAllTheThings) - A massive library of payloads for every web vulnerability imaginable.
* [Impacket](https://github.com/fortra/impacket) - A collection of Python classes for working with network protocols (SMB, MSRPC) - essential for Windows network hacking.
* [Aircrack-ng](https://github.com/aircrack-ng/aircrack-ng) - The standard for auditing wireless networks and cracking WPA/WPA2.

---

## 🏗️ System Design & Architecture

- [system-design-primer](https://github.com/donnemartin/system-design-primer) - Learn how to design large-scale systems.
- [system-design-resources](https://github.com/InterviewReady/system-design-resources) - Extensive collection of system design resources.
- [awesome-system-design](https://github.com/madd86/awesome-system-design) - Curated list of system design materials.
- [design-patterns-for-humans](https://github.com/kamranahmedse/design-patterns-for-humans) - Design patterns explained simply.
- [awesome-microservices](https://github.com/mfornos/awesome-microservices) - Curated list on Microservices.
- [awesome-architecture](https://github.com/pavel-shirshov/awesome-architecture) - Software architecture resources.
- [awesome-scalability](https://github.com/binhnguyennus/awesome-scalability) - High scalability, availability, and stability patterns.

---

## 📚 Awesome Lists & Resources

- [awesome](https://github.com/sindresorhus/awesome) - The most awesome curated lists on GitHub.
- [awesome-awesomeness](https://github.com/bayandin/awesome-awesomeness) - A curated list of awesome awesomeness.
- [best-of-lists](https://github.com/best-of-lists/best-of) - Discover awesome open-source projects, ranked by quality and updated weekly.
- [awesome-lists](https://github.com/t3chnoboy/awesome-lists) - List of awesome lists.
- [awesome-cheatsheets](https://github.com/LeCoupa/awesome-cheatsheets) - Useful programming cheatsheets.
- [awesome-design](https://github.com/gztchan/awesome-design) - Curated list of design resources.
- [awesome-interview-questions](https://github.com/DopplerHQ/awesome-interview-questions) - Lists of interview questions by technology.
- [Project-Awesome.org](https://project-awesome.org/) - A categorized web interface for awesome lists.
- [awesome.facts.dev](https://awesome.facts.dev/) - The most popular awesome lists on GitHub, ranked and categorized.
- [awesome-open-source](https://awesomeopensource.com/) - Search, curate, and share the best open-source projects.
- [top-github-repositories-which-everyone-should-look](https://github.com/md8-habibullah/top-github-repositories-which-everyone-should-look) - A handpicked list of top GitHub repositories everyone should look at.

---

## 🛠️ Developer Tools & Utilities

- [gitignore](https://github.com/github/gitignore) - Useful .gitignore templates.
- [ohmyzsh](https://github.com/ohmyzsh/ohmyzsh) - A delightful community-driven framework for managing your zsh configuration.
- [powerlevel10k](https://github.com/romkatv/powerlevel10k) - Super flexible and fast zsh theme.
- [prettier](https://github.com/prettier/prettier) - Code formatter.
- [eslint](https://github.com/eslint/eslint) - Pluggable JavaScript linter.
- [homebrew](https://github.com/Homebrew/brew) - The missing package manager for macOS (or Linux).
- [nvm](https://github.com/nvm-sh/nvm) - Node version manager.
- [fzf](https://github.com/junegunn/fzf) - A command-line fuzzy finder.
- [tmux](https://github.com/tmux/tmux) - Terminal multiplexer.
- [ripgrep](https://github.com/BurntSushi/ripgrep) - Fast command-line search tool.
- [shields](https://github.com/badges/shields) - Quality metadata badges for open source projects.
- [IT Tools](https://github.com/CorentinTh/it-tools.git) - Collection of handy online tools for developers, with great UX.

---

### 🏆 GitHub Profile & Achievement Showcases

- [github-profile-trophy](https://github.com/ryo-ma/github-profile-trophy) - Show off your GitHub trophies on your profile.
- [profile-readme-stats](https://github.com/anuraghazra/github-readme-stats) - Dynamic stats for your GitHub profile README.

---

### 🎨 Themes & Customizations

- [plymouth-themes](https://github.com/adi1090x/plymouth-themes) - Collection of beautiful Linux boot splash themes.
- [awesome-terminal-fonts](https://github.com/ryanoasis/nerd-fonts) - Fonts patched with a high number of glyphs/icons.

---

## 🎨 Design, Frontend & UX

- [design-resources-for-developers](https://github.com/bradtraversy/design-resources-for-developers) - Curated list of design resources.
- [awesome-design-systems](https://github.com/alexpate/awesome-design-systems) - Design systems, pattern libraries, and more.
- [tailwindcss](https://github.com/tailwindlabs/tailwindcss) - Utility-first CSS framework.
- [bootstrap](https://github.com/twbs/bootstrap) - The most popular HTML, CSS, and JS library.
- [fontawesome](https://github.com/FortAwesome/Font-Awesome) - The iconic font and CSS toolkit.
- [awesome-css](https://github.com/awesome-css-group/awesome-css) - CSS frameworks, tools, and resources.

---

## 📊 Visualization, Data & Charts

- [awesome-visualization](https://github.com/sorrycc/awesome-visualization) - Curated list of visualization libraries.
- [d3](https://github.com/d3/d3) - Bring data to life with SVG, Canvas and HTML.
- [chart.js](https://github.com/chartjs/Chart.js) - Simple yet flexible JavaScript charting.
- [awesome-dataviz](https://github.com/fasouto/awesome-dataviz) - Curated list of data visualization libraries.
- [echarts](https://github.com/apache/echarts) - Powerful visualization library for browser.

---

## 💼 Job Search & Career

- [tech-jobs-with-relocation](https://github.com/AndrewStetsenko/tech-jobs-with-relocation) - Tech jobs with relocation.
- [engineering-blogs](https://github.com/kilimchoi/engineering-blogs) - A curated list of engineering blogs.
- [awesome-remote-job](https://github.com/lukasz-madon/awesome-remote-job) - Curated list of remote jobs.

---

## 🗃️ Miscellaneous / General

- [best-websites-a-programmer-should-visit](https://github.com/sdmg15/Best-websites-a-programmer-should-visit) - Useful sites for programmers.
- [what-happens-when](https://github.com/alex/what-happens-when) - What happens when you type a URL into your browser.
- [build-your-own-x](https://github.com/codecrafters-io/build-your-own-x) - Tutorials on building your own DB, Shell, etc.
- [awesome-hacker-news](https://github.com/HackerNews/API) - Everything about Hacker News.
- [movies-for-hackers](https://github.com/k4m4/movies-for-hackers) - Movies every hacker should watch.

---

## 💬 Top Open Source Chat & Workspace Messaging Platforms

- [Rocket.Chat](https://github.com/RocketChat/Rocket.Chat) - The leading open source team chat platform, Slack alternative, with rich integrations and self-hosting.
- [Mattermost](https://github.com/mattermost/mattermost) - Secure, self-hosted Slack alternative for teams and enterprises.
- [Matrix (Synapse)](https://github.com/matrix-org/synapse) - Matrix protocol reference server, a decentralized, federated, end-to-end encrypted messaging network.
- [Element](https://github.com/vector-im/element-web) - The flagship Matrix client, formerly Riot, web and desktop app.
- [Telegram (Unofficial, open clients)](https://github.com/telegramdesktop/tdesktop) - Unofficial open source desktop client for Telegram.
- [Wire](https://github.com/wireapp/wire) - Secure, cross-platform team collaboration platform.
- [Zulip](https://github.com/zulip/zulip) - Powerful threaded open source group chat, great for remote teams.
- [Rocket.Chat.ReactNative](https://github.com/RocketChat/Rocket.Chat.ReactNative) - Mobile client for Rocket.Chat.
- [Jitsi Meet](https://github.com/jitsi/jitsi-meet) - Secure, scalable open source video chat and conferencing platform.
- [SimpleX Chat](https://github.com/simplex-chat/simplex-chat) - Private, decentralized, and serverless messenger.
- [Conduit](https://gitlab.com/famedly/conduit) - Lightweight Matrix homeserver written in Rust.
- [Openfire](https://github.com/igniterealtime/Openfire) - Real-time collaboration server based on XMPP protocol.
- [SOGo](https://github.com/Alinto/sogo) - Groupware server with calendar, contacts, and chat.
- [Open Source WhatsApp Clients](https://github.com/adiwajshing/Baileys) - Unofficial WhatsApp Web API for Node.js.

---

## 🐧 Linux & Command Line Tools

A curated list of repositories to master the Linux ecosystem, from core fundamentals to high-performance modern replacements.

- [jlevy/the-art-of-command-line](https://github.com/jlevy/the-art-of-command-line) - A comprehensive collection of tips and best practices for using the command line effectively.
- [bobbyiliev/101-linux-commands-ebook](https://github.com/bobbyiliev/101-linux-commands-ebook) - An open-source eBook featuring 101 essential Linux commands.
- [kodekloudhub/linux-basics-course](https://github.com/kodekloudhub/linux-basics-course) - A structured course covering Linux basics, including working with the shell and shell scripting.
- [danielmapar/LinuxCommandLine](https://github.com/danielmapar/LinuxCommandLine) - Provides a collection of basic Linux commands and insights into the Linux file system hierarchy.
- [NaiveNeuron/TermAdventure](https://github.com/NaiveNeuron/TermAdventure) - An interactive learning tool that teaches UNIX command-line skills through a text adventure game format.
- [tldr-pages/tldr](https://github.com/tldr-pages/tldr) - Simplified and community-driven man pages that provide concise examples for command-line tools.
- [krother/bash_tutorial](https://github.com/krother/bash_tutorial) - This tutorial helps you become familiar with bash, the Linux command line, through hands-on exercises.
- [nuitrcs/commandlineworkshop](https://github.com/nuitrcs/commandlineworkshop) - A workshop that introduces the basics of the bash shell, covering essential commands and navigation techniques.
- [labex-labs/linux-free-tutorials](https://github.com/labex-labs/linux-free-tutorials) - A collection of 80 free tutorials for Linux, offering a comprehensive learning path.
- [get543/linux-beginner-guide](https://github.com/get543/linux-beginner-guide) - An ultimate guide for beginner Linux users, covering keyboard shortcuts and basic commands.

---

#### 🎓 Mastering the Fundamentals

* [jlevy/the-art-of-command-line](https://github.com/jlevy/the-art-of-command-line) - A masterclass on one page: comprehensive tips and best practices for every level.
* [tldr-pages/tldr](https://github.com/tldr-pages/tldr) - Practical, community-driven examples that replace long manual pages.
* [bobbyiliev/101-linux-commands-ebook](https://github.com/bobbyiliev/101-linux-commands-ebook) - An essential open-source eBook for building a solid command foundation.
* [kodekloudhub/linux-basics-course](https://github.com/kodekloudhub/linux-basics-course) - A structured path for learning shell scripting and system hierarchy.

#### 🚀 The "Modern Unix" Power Tools (Rust-Powered)

* [eza-community/eza](https://github.com/eza-community/eza) - A modern, maintained replacement for \`ls\` with colors and git integration.
* [sharkdp/bat](https://github.com/sharkdp/bat) - A \`cat\` clone with syntax highlighting, line numbers, and git integration.
* [ajeetdsouza/zoxide](https://github.com/ajeetdsouza/zoxide) - A smarter \`cd\` command that learns your habits to help you navigate instantly.
* [BurntSushi/ripgrep](https://github.com/BurntSushi/ripgrep) - The fastest text search tool (\`grep\` alternative) that respects your \`.gitignore\`.
* [sharkdp/fd](https://github.com/sharkdp/fd) - A simple, fast, and user-friendly alternative to the \`find\` command.
* [aristocratos/btop](https://github.com/aristocratos/btop) - An immersive, high-performance system monitor (the successor to \`htop\`).
* [mfontanini/duf](https://www.google.com/search?q=https://github.com/mfontanini/duf) - A better \`df\` utility with clear, colorful graphs for disk usage.
* [dalance/procs](https://github.com/dalance/procs) - A modern replacement for \`ps\` written in Rust with colored output.

---

### 🐚 Shell Customization & Terminal Experience

#### 💻 Terminal Emulators (The High-Performance Tier)

* [alacritty/alacritty](https://github.com/alacritty/alacritty) - A cross-platform, GPU-accelerated terminal emulator focused on speed.
* [kovidgoyal/kitty](https://github.com/kovidgoyal/kitty) - A modern, feature-rich, GPU-based terminal supporting images and ligatures.
* [wez/wezterm](https://github.com/wez/wezterm) - A powerful GPU-accelerated terminal emulator and multiplexer written in Rust.

#### 🔧 Shell Frameworks & Prompt Enhancements

* [ohmyzsh/ohmyzsh](https://github.com/ohmyzsh/ohmyzsh) - The gold standard framework for managing Zsh with 300+ plugins.
* [starship/starship](https://github.com/starship/starship) - The minimal, blazing-fast, and customizable prompt for *any* shell.
* [romkatv/powerlevel10k](https://github.com/romkatv/powerlevel10k) - The fastest Zsh theme with an easy configuration wizard.
* [zsh-users/zsh-autosuggestions](https://github.com/zsh-users/zsh-autosuggestions) - Fish-like completion suggestions for Zsh.
* [Bash-it](https://github.com/Bash-it/bash-it) – A collection of community Bash commands and scripts.
* [Prezto](https://github.com/sorin-ionescu/prezto) – A speedy Zsh configuration framework.
* [md8-habibullah/awesome-shell](https://github.com/md8-habibullah/awesome-shell) – A curated list focusing on shell style and customization.


#### 🖼️ Terminal Information & Aesthetics

* [Neofetch](https://github.com/dylanaraps/neofetch) – A command-line system information tool.
* [fastfetch-cli/fastfetch](https://github.com/fastfetch-cli/fastfetch) - A much faster and more feature-rich alternative to the original \`neofetch\`.
* [junegunn/fzf](https://github.com/junegunn/fzf) - The essential command-line fuzzy finder for files, history, and git.
* [zsh-syntax-highlighting](https://github.com/zsh-users/zsh-syntax-highlighting) – Syntax highlighting for the Zsh shell.
* [jesseduffield/lazygit](https://github.com/jesseduffield/lazygit) - A beautiful terminal UI for git commands.
* [charmbracelet/glow](https://github.com/charmbracelet/glow) - Render markdown on the CLI with high-quality styling.

---

## 🚀 Want More? Explore Further!

- 🌟 [GitHub Trending](https://github.com/trending) - See what’s hot on GitHub right now.
- 🥇 [best-of-lists](https://github.com/best-of-lists) - Discover curated “best-of” open-source projects by category.
- 🏅 [Project-Awesome.org](https://project-awesome.org/) - Browse the best “Awesome” lists in a user-friendly way.
- 💼 [Awesome Open Source](https://awesomeopensource.com/) - Find, curate, and share the best open-source projects.
- 🔍 [GitHub Explore](https://github.com/explore) - Personalized recommendations for projects, topics, and collections.
- 📝 [Awesome Lists](https://github.com/sindresorhus/awesome) - The motherlode of curated “awesome” lists.
- 🏆 [GitHub Stars](https://stars.github.com/) - See what top developers are starring.
- 📝 [GitHub Topics](https://github.com/topics) - Browse open source projects by topics like AI, blockchain, web, and more.
- 🤖 [GitHub Copilot](https://github.com/features/copilot) - Your AI pair programmer (for code, not repo discovery!)
- 📰 [Open Source Insights](https://deps.dev/) - Analyze and compare open source packages.
- 💬 [Reddit r/opensource](https://www.reddit.com/r/opensource/) - Community-driven open source recommendations.
- 🧑‍💻 [Hacker News “Show HN”](https://news.ycombinator.com/show) - Trending open source launches.
- 📰 [LibHunt - Curated lists](https://www.libhunt.com/topic/curated-list) - Trending and best open source project lists.

---

## 🤝 Contributing

Want to make this list even better? See [CONTRIBUTING.md](CONTRIBUTING.md) and open a pull request!

- Suggest new repos
- Fix errors or descriptions
- Add new categories

---

## 📣 Share This List

If you found this helpful, please star ⭐, fork 🍴, and share with your friends and communities!

> _Feel free to fork, suggest, or contribute to this list!_  
> _Maintained by [md8-habibullah](https://github.com/md8-habibullah)_

---
`;
const summaries = {
  "MCP: AI & Research": "Research, model tooling, retrieval, and AI workflow servers.",
  "MCP: Development & DevOps": "Build, test, ship, and operate software with connected tools.",
  "MCP: Data & Infrastructure": "Databases, cloud platforms, and data infrastructure services.",
  "MCP: SaaS & Business": "Work management, communication, documents, and business operations.",
  "MCP: Fintech & E-commerce": "Payments, markets, commerce, and financial data services.",
  "MCP: Utilities & Monitoring": "Observability, automation, mapping, and helpful utility services.",
  "AI Chatbots": "Direct chat access to leading AI assistants.",
  "Multiple Model Platforms": "Compare, route, and run models from multiple providers.",
  "AI Search & Research Tools": "Search, literature discovery, and research assistance.",
  "Image Generation": "Create, edit, and run image-generation workflows.",
  "Video Generation": "Generate and experiment with AI video tools.",
  "Audio & Music Generation": "Create music, sound, and audio with AI.",
  "Text-to-Speech & Voice AI": "Synthesize speech and build voice experiences.",
  "AI Coding Tools": "AI-assisted developer environments and coding utilities.",
  "Best GitHub Repositories": "A curated directory of open-source projects for developers."
};
const resourceSections = (() => {
  let group = "Resource directory";
  let current = null;
  const sections = [];
  const createSection = (title) => {
    const section = {
      id: `${group}-${title}-${sections.length}`,
      group,
      title,
      summary: summaries[title] ?? "Useful tools and services for this category.",
      links: []
    };
    sections.push(section);
    return section;
  };
  for (const line of source.split("\n")) {
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const title = heading[2].replace(/^[^\p{L}\p{N}]+/u, "").trim();
      if (level === 3) {
        group = title;
        current = null;
      } else {
        current = createSection(title);
      }
      continue;
    }
    const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
    for (const match of line.matchAll(linkPattern)) {
      const name = match[1].trim();
      const url = match[2].trim();
      if (current && name && url && !/fmhy|freemediaheckyeah/i.test(`${name} ${url}`)) {
        const rest = line.slice(match.index + match[0].length).trim();
        const descMatch = rest.match(/^-\s+(.+)$/);
        const description = descMatch ? descMatch[1].trim() : "";
        const keywords = description.match(/#(\w+)/g)?.map((kw) => kw.slice(1)) || [];
        current.links.push({ name, url, ...keywords.length ? { keywords } : {} });
      }
    }
  }
  group = "Developer resources";
  const githubSection = createSection("Best GitHub Repositories");
  const repositoryUrl = /^https:\/\/github\.com\/[^/]+\/[^/?#]+\/?$/;
  for (const line of githubRepositorySource.split("\n")) {
    const match = line.match(/^\s*[-*]\s+.*?\[([^\]]+)\]\((https:\/\/github\.com\/[^)]+)\)/);
    if (!match) continue;
    const name = match[1].trim();
    const url = match[2].trim();
    if (name && repositoryUrl.test(url)) githubSection.links.push({ name, url });
  }
  return sections.filter((section) => section.links.length > 0);
})();
const resourceCount = resourceSections.reduce((total, section) => total + section.links.length, 0);
const modulo = (value, length) => (value % length + length) % length;
function ResourcePanelModal({ onClose }) {
  const uid = reactExports.useId().replace(/:/g, "");
  const accentId = useStore(prefsStore, (state) => state.accent);
  const accentColor = ACCENTS.find((item) => item.id === accentId)?.color ?? "#6d6cf5";
  const [query, setQuery] = reactExports.useState("");
  const [groupFilter, setGroupFilter] = reactExports.useState("all");
  const [position, setPosition] = reactExports.useState(0);
  const [dragAngle, setDragAngle] = reactExports.useState(null);
  const [expandedAccordionId, setExpandedAccordionId] = reactExports.useState(null);
  const dialRef = reactExports.useRef(null);
  const pivotRef = reactExports.useRef(null);
  const wheelRef = reactExports.useRef(null);
  const tabRefs = reactExports.useRef([]);
  const positionRef = reactExports.useRef(position);
  positionRef.current = position;
  const suppressClickUntil = reactExports.useRef(0);
  const gesture = reactExports.useRef(null);
  const groups = reactExports.useMemo(() => {
    const seen = /* @__PURE__ */ new Set();
    const list = [];
    for (const section of resourceSections) {
      if (!seen.has(section.group)) {
        seen.add(section.group);
        list.push(section.group);
      }
    }
    return list;
  }, []);
  const visibleSections = reactExports.useMemo(() => {
    const needle = query.trim().toLowerCase();
    const needleWords = needle.split(/\s+/).filter(Boolean);
    return resourceSections.filter((section) => groupFilter === "all" || section.group === groupFilter).map((section) => ({
      ...section,
      links: needle ? section.links.filter((link) => {
        const haystack = `${link.name} ${section.title} ${section.group} ${link.keywords?.join(" ") ?? ""}`.toLowerCase();
        const allWordsMatch = needleWords.every((word) => haystack.includes(word));
        const anyWordMatch = needleWords.some((word) => haystack.includes(word));
        return needleWords.length > 1 ? allWordsMatch : anyWordMatch || haystack.includes(needle);
      }) : section.links
    })).filter((section) => section.links.length > 0);
  }, [groupFilter, query]);
  const count = visibleSections.length;
  const step = count ? 360 / count : 10;
  const index = count ? modulo(position, count) : 0;
  const selected = visibleSections[index] ?? null;
  const rotation = dragAngle ?? -position * step;
  reactExports.useEffect(() => {
    setPosition(0);
    setDragAngle(null);
    setExpandedAccordionId(null);
  }, [groupFilter, query]);
  reactExports.useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  const choose = reactExports.useCallback(
    (next, focus = false) => {
      if (!count) return;
      setPosition(next);
      setDragAngle(null);
      if (focus) tabRefs.current[modulo(next, count)]?.focus({ preventScroll: true });
    },
    [count]
  );
  const chooseRef = reactExports.useRef(choose);
  chooseRef.current = choose;
  const selectIndex = (next, focus = false) => {
    if (!count) return;
    let delta = modulo(next - index, count);
    if (delta > count / 2) delta -= count;
    choose(position + delta, focus);
  };
  reactExports.useEffect(() => {
    const element = dialRef.current;
    if (!element || count < 2) return;
    let accumulated = 0;
    let last = 0;
    let lastEvent = 0;
    const onWheel = (event) => {
      if (event.ctrlKey || gesture.current) return;
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (!delta) return;
      event.preventDefault();
      const now = performance.now();
      if (now - last < 180) return;
      if (now - lastEvent > 200) accumulated = 0;
      lastEvent = now;
      accumulated += delta * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? 500 : 1);
      if (Math.abs(accumulated) >= 35) {
        chooseRef.current(positionRef.current + Math.sign(accumulated), false);
        accumulated = 0;
        last = now;
      }
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [count]);
  const pointAngle = (x, y) => {
    const point = pivotRef.current?.getBoundingClientRect();
    return point ? Math.atan2(y - point.top, x - point.left) * 180 / Math.PI : 0;
  };
  const cancelGesture = (event) => {
    if (gesture.current?.pointer !== event.pointerId) return;
    gesture.current = null;
    setDragAngle(null);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };
  const finishGesture = (event) => {
    const state = gesture.current;
    if (!state || state.pointer !== event.pointerId) return;
    const next = state.moving ? Math.round(-state.rotation / step) : position;
    if (state.moving) suppressClickUntil.current = performance.now() + 500;
    cancelGesture(event);
    if (state.moving) choose(next);
  };
  const onDialKeyDown = (event) => {
    if (["ArrowRight", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      choose(position + 1, true);
    } else if (["ArrowLeft", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      choose(position - 1, true);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      selectIndex(event.key === "Home" ? 0 : count - 1, true);
    }
  };
  const totalMatchingLinks = reactExports.useMemo(
    () => visibleSections.reduce((sum, section) => sum + section.links.length, 0),
    [visibleSections]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "gf-resource-backdrop fixed inset-0 z-40 flex items-center justify-center bg-black/45 p-3 sm:p-5",
      role: "presentation",
      onMouseDown: onClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "gf-glass gf-resource-showcase relative flex h-[min(90dvh,840px)] w-[min(1160px,96vw)] flex-col overflow-hidden rounded-[28px]",
          "aria-label": "Resource directory",
          role: "dialog",
          "aria-modal": "true",
          onMouseDown: (event) => event.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AgencyPrismLight,
              {
                color: accentColor,
                lightColor: "#ffffff",
                background: "transparent",
                intensity: 0.85,
                opacity: 0.22,
                grain: 0.24,
                speed: 0.25,
                origin: { x: 0.08, y: 0.42 },
                fadeEdges: true,
                style: { zIndex: 0 }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "relative z-10 flex flex-col gap-3 border-b border-[var(--gf-glass-border)] px-6 pt-5 pb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "m-0 text-[10px] font-bold tracking-[0.14em] text-accent uppercase", children: "CURATED DIRECTORY" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-0.5 text-[22px] leading-tight font-semibold tracking-tight text-fg", children: [
                    "Resources",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 text-[12.5px] font-normal text-muted", children: [
                      totalMatchingLinks,
                      " of ",
                      resourceCount,
                      " tools"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 items-center justify-end gap-2.5 sm:max-w-[380px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "gf-resource-showcase__search flex h-10 flex-1 items-center gap-2 rounded-full border border-[var(--gf-glass-border-strong)] px-3.5 text-muted", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 15, "aria-hidden": true, className: "shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        value: query,
                        onChange: (event) => setQuery(event.target.value),
                        placeholder: "Search tools, AI, MCP…",
                        "aria-label": "Search resources",
                        autoFocus: true,
                        className: "min-w-0 flex-1 border-0 bg-transparent text-[13px] text-fg outline-none placeholder:text-muted"
                      }
                    ),
                    query ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": "Clear search",
                        className: "text-muted hover:text-fg",
                        onClick: () => setQuery(""),
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14, "aria-hidden": true })
                      }
                    ) : null
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gf-icon-btn gf-icon-btn--bordered",
                      "aria-label": "Close resource directory",
                      onClick: onClose,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 17, "aria-hidden": true })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "gf-scroll flex items-center gap-4 overflow-x-auto pb-0.5",
                  role: "group",
                  "aria-label": "Filter resources by group",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "aria-pressed": groupFilter === "all",
                        onClick: () => setGroupFilter("all"),
                        className: `shrink-0 border-b pb-1.5 text-[12.5px] transition-colors ${groupFilter === "all" ? "border-fg font-medium text-fg" : "border-transparent text-muted hover:text-fg"}`,
                        children: "All"
                      }
                    ),
                    groups.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "aria-pressed": groupFilter === group,
                        onClick: () => setGroupFilter(group),
                        className: `shrink-0 border-b pb-1.5 text-[12.5px] transition-colors ${groupFilter === group ? "border-fg font-medium text-fg" : "border-transparent text-muted hover:text-fg"}`,
                        children: group
                      },
                      group
                    ))
                  ]
                }
              )
            ] }),
            selected ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-resource-showcase__layout relative z-10 grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col border-b border-[var(--gf-glass-border)] px-5 py-4 lg:border-r lg:border-b-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    ref: dialRef,
                    "data-dragging": dragAngle !== null,
                    className: "gf-resource-dial relative flex-1 overflow-hidden select-none",
                    style: { "--aia-turn": `${rotation}deg` },
                    onPointerDown: (event) => {
                      if (gesture.current || event.button !== 0 || event.target.closest("a")) {
                        return;
                      }
                      suppressClickUntil.current = 0;
                      const target = -position * step;
                      const matrix = new DOMMatrixReadOnly(
                        wheelRef.current ? getComputedStyle(wheelRef.current).transform : void 0
                      );
                      let shown = Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
                      shown += 360 * Math.round((target - shown) / 360);
                      gesture.current = {
                        pointer: event.pointerId,
                        x: event.clientX,
                        y: event.clientY,
                        lastAngle: pointAngle(event.clientX, event.clientY),
                        startRotation: shown,
                        rotation: shown,
                        touch: event.pointerType !== "mouse",
                        moving: false
                      };
                      setDragAngle(shown);
                    },
                    onPointerMove: (event) => {
                      const state = gesture.current;
                      if (!state || state.pointer !== event.pointerId) return;
                      if (event.pointerType === "mouse" && !(event.buttons & 1)) {
                        cancelGesture(event);
                        return;
                      }
                      const dx = event.clientX - state.x;
                      const dy = event.clientY - state.y;
                      if (!state.moving) {
                        if (Math.hypot(dx, dy) < 7) return;
                        if (state.touch && Math.abs(dy) > Math.abs(dx)) {
                          cancelGesture(event);
                          return;
                        }
                        state.moving = true;
                        event.currentTarget.setPointerCapture(event.pointerId);
                      }
                      const angle = pointAngle(event.clientX, event.clientY);
                      state.rotation = state.touch ? state.startRotation + dx * 0.22 : state.rotation + (angle - state.lastAngle + 540) % 360 - 180;
                      state.lastAngle = angle;
                      setDragAngle(state.rotation);
                    },
                    onPointerUp: finishGesture,
                    onPointerCancel: cancelGesture,
                    onLostPointerCapture: cancelGesture,
                    onPointerLeave: (event) => {
                      if (gesture.current && !gesture.current.moving) cancelGesture(event);
                    },
                    onClickCapture: (event) => {
                      if (event.detail !== 0 && performance.now() < suppressClickUntil.current) {
                        event.preventDefault();
                        event.stopPropagation();
                        suppressClickUntil.current = 0;
                      }
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: pivotRef, className: "gf-resource-dial__pivot" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          ref: wheelRef,
                          className: "gf-resource-dial__wheel",
                          role: "tablist",
                          "aria-label": "Select a resource category",
                          "aria-orientation": "vertical",
                          children: visibleSections.map((section, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "gf-resource-dial__arm",
                              style: { transform: `rotate(${i * step}deg)` },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "button",
                                {
                                  type: "button",
                                  role: "tab",
                                  id: `${uid}-cat-${section.id}`,
                                  "aria-selected": index === i,
                                  "aria-controls": `${uid}-detail`,
                                  tabIndex: index === i ? 0 : -1,
                                  ref: (node) => {
                                    tabRefs.current[i] = node;
                                  },
                                  className: "gf-resource-dial__choice",
                                  onClick: () => selectIndex(i),
                                  onKeyDown: onDialKeyDown,
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: section.title.replace(/^MCP: /, "") }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
                                      section.links.length,
                                      " tools · ",
                                      section.group
                                    ] })
                                  ]
                                }
                              )
                            },
                            section.id
                          ))
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "gf-resource-dial__dot",
                          "aria-hidden": "true",
                          style: { backgroundColor: accentColor }
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 border-t border-[var(--gf-glass-border)] pt-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11.5px] text-muted", children: [
                    "Scroll or drag to browse (",
                    index + 1,
                    "/",
                    count,
                    ")"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": "Previous category",
                        onClick: () => choose(position - 1),
                        disabled: count < 2,
                        className: "flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gf-glass-border-strong)] text-fg transition hover:bg-[var(--gf-hover)] disabled:opacity-30",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 15, "aria-hidden": true })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": "Next category",
                        onClick: () => choose(position + 1),
                        disabled: count < 2,
                        className: "flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gf-glass-border-strong)] text-fg transition hover:bg-[var(--gf-hover)] disabled:opacity-30",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 15, "aria-hidden": true })
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "gf-scroll min-h-0 overflow-y-auto px-6 py-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "article",
                  {
                    id: `${uid}-detail`,
                    role: "tabpanel",
                    "aria-labelledby": `${uid}-cat-${selected.id}`,
                    className: "gf-resource-showcase__spotlight",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 border-b border-[var(--gf-glass-border)] pb-3 text-[12.5px] text-muted", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: selected.group }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                          selected.links.length,
                          " ",
                          selected.links.length === 1 ? "resource" : "resources"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-[clamp(24px,3vw,38px)] leading-[1.1] font-normal tracking-[-0.03em] text-fg", children: selected.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[14.5px] leading-relaxed text-secondary", children: selected.summary }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-resource-panel__links mt-5", children: selected.links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: link.url,
                          target: "_blank",
                          rel: "noreferrer",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: link.name }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 14, "aria-hidden": true })
                          ]
                        },
                        `${selected.id}-${link.name}-${link.url}`
                      )) })
                    ]
                  },
                  selected.id
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "mb-3 text-[12px] font-medium tracking-wider text-muted uppercase", children: [
                    "Explore all categories (",
                    visibleSections.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-resource-accordions", children: visibleSections.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Accordion,
                    {
                      id: `${uid}-acc-${section.id}`,
                      title: section.title.replace(/^MCP: /, ""),
                      note: section.group,
                      count: String(section.links.length),
                      open: expandedAccordionId === section.id,
                      onToggle: () => setExpandedAccordionId(
                        (prev) => prev === section.id ? null : section.id
                      ),
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gf-resource-panel__links pb-5", children: section.links.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: link.url,
                          target: "_blank",
                          rel: "noreferrer",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: link.name }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 14, "aria-hidden": true })
                          ]
                        },
                        `acc-${section.id}-${link.name}-${link.url}`
                      )) })
                    },
                    section.id
                  )) })
                ] })
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[14px] text-muted", children: [
                "No resources match “",
                query,
                "”."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "gf-btn",
                  onClick: () => {
                    setQuery("");
                    setGroupFilter("all");
                  },
                  children: "Reset search & filters"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
export {
  ResourcePanelModal as default
};
