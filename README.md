# learning-playwright-typescript
Learning playwright with typescript

## Application Under Test (AUT): Plane Community Edition

<details>
<summary>Click to expand</summary>

### Overview

The target application for this automation project is **Plane Community Edition**, an open-source project management platform.

Plane provides features such as:
- Workspace and project management
- Issue and task tracking
- Cycles and modules
- Labels and workflows
- User and workspace management
- REST API

### Official Documentation

- [Plane – Docker Compose Installation](https://developers.plane.so/self-hosting/methods/docker-compose#install-community-edition)
- [Plane GitHub Repository](https://github.com/makeplane/plane)

### Local Installation

Plane is self-hosted locally using Docker Desktop on Windows.

Installation follows the official Community Edition Docker Compose guide.

**Installation steps:**

1. Create the deployment directory:

   ```bash
   mkdir plane-selfhost
   cd plane-selfhost
   ```

2. Download the installation script:

   ```bash
   curl -fsSL -o setup.sh https://github.com/makeplane/plane/releases/latest/download/setup.sh
   ```

3. Make the script executable and run it:

   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

4. Select `1) Install` to generate the Docker Compose configuration.

5. Exit the installer and configure `plane-app/plane.env`.

6. Set the local environment,ie:

   ```env
   LISTEN_HTTP_PORT=8083
   WEB_URL=http://localhost:8083
   CORS_ALLOWED_ORIGINS=http://localhost:8083
   ```

7. Run the installation script again and select `2) Start`.

**Local application URL:**

http://localhost:8083

### Custom Configuration: Static Asset Rate Limit

**Problem**

During initial usage and browser refreshes, Plane returned HTTP 429 (Too Many Requests) for frontend JavaScript assets.

Investigation identified a Caddy rate limit in both the `web` and `admin` containers:

```caddyfile
rate_limit {
    zone static {
        key {client_ip}
        events 300
        window 1m
    }
}
```

The default limit of 300 requests per minute was insufficient for the intended browser automation workload.

**Solution**

Increase the static asset rate limit to 100,000 requests per minute in both frontend containers.

Run the following commands from the `plane-app` directory:

**Web container:**

```bash
docker compose --env-file plane.env exec web sh -c \
"sed -i 's/events 300/events 100000/' /etc/caddy/Caddyfile && caddy reload --config /etc/caddy/Caddyfile"
```

**Admin container:**

```bash
docker compose --env-file plane.env exec admin sh -c \
"sed -i 's/events 300/events 100000/' /etc/caddy/Caddyfile && caddy reload --config /etc/caddy/Caddyfile"
```

**Resulting configuration:**

```caddyfile
rate_limit {
    zone static {
        key {client_ip}
        events 100000
        window 1m
    }
}
```

**Important notes:**

- Apply the adjustment to both `web` and `admin` containers.
- The adjustment applies to frontend static asset requests, not API or authentication rate limits.
- The existing `API_KEY_RATE_LIMIT` and `AUTHENTICATION_RATE_LIMIT` environment variables remain unchanged.
- This modification is applied directly inside running containers. It is not persistent and may be reset when containers are recreated or images are upgraded. Reapply the commands when necessary.
- This configuration is intended for a local QA automation environment, not an internet-facing production deployment.

### Verification

After applying the adjustment:

1. Open http://localhost:8083.
2. Perform a hard refresh (`Ctrl + Shift + R`).
3. Check browser DevTools → Network.
4. Confirm frontend JavaScript assets load successfully without HTTP 429 responses.

### Docker Management

Run these commands from the `plane-selfhost` directory:

| Action | Command |
|---|---|
| Start | `./setup.sh` → Option 2 |
| Stop | `./setup.sh` → Option 3 |
| Restart | `./setup.sh` → Option 4 |
| View logs | `./setup.sh` → Option 6 |

Plane's deployment configuration and persistent data are maintained under the `plane-selfhost/plane-app` directory.



## Initial Plane Setup

After successfully installing Plane Community Edition locally, complete the following steps before running the automation tests.

### 1 Create a User Account

1. Open Plane in your browser:

   ```text
   http://localhost:8083
   ```

2. Register your first user account.
3. Complete the initial account setup.

> **Note:** Keep the account credentials. They will be used by the UI automation tests.

### 2 Create a Workspace

1. After logging in, create a new workspace.
2. Enter your preferred workspace name.
3. Complete the workspace setup.

For this project, the workspace URL should look similar to:

```text
http://localhost:8083/automation
```

In this example, `automation` is the workspace slug.

Keep this slug because the API tests use it to construct workspace-specific endpoints.

### 3 Generate a Personal API Key

1. Log in to Plane.
2. Open your account settings.
3. Navigate to the API tokens section.
4. Generate a new Personal Access Token (PAT).
5. Copy and securely store the token.

The API automation uses this token through the `X-API-Key` request header.

**Important:** Do not commit your API key or account password to Git.

### 4 Configure Environment Variables

Create a `.env` file in the project root directory.

```env
# Plane Instance
PLANE_BASE_URL=http://localhost:8083
PLANE_WORKSPACE_SLUG=automation

# Plane API Authentication
PLANE_API_KEY=your_personal_access_token

# Plane UI Authentication
PLANE_USERNAME=your_email@example.com
PLANE_PASSWORD=your_password
```

Replace the example values with your actual Plane configuration.

| Variable | Description |
|---|---|
| `PLANE_BASE_URL` | Local Plane instance URL |
| `PLANE_WORKSPACE_SLUG` | Workspace slug from the workspace URL |
| `PLANE_API_KEY` | Personal Access Token for API requests |
| `PLANE_USERNAME` | User email for UI login |
| `PLANE_PASSWORD` | User password for UI login |

### 5 Verify Your Configuration

Before running the tests, verify that:

- Plane is accessible at `PLANE_BASE_URL`.
- You can log in using the configured credentials.
- The workspace slug matches your workspace URL.
- Your API key is valid.

Make sure `.env` is included in `.gitignore`:

```gitignore
.env
```

You can provide a `.env.example` file with placeholder values so other contributors know which variables are required.

```env
PLANE_BASE_URL=http://localhost:8083
PLANE_WORKSPACE_SLUG=automation
PLANE_API_KEY=
PLANE_USERNAME=
PLANE_PASSWORD=
```

</details>


## Mobile Automation Setup

To access the locally hosted Plane CE instance from an Android device, use **ADB Reverse Port Forwarding**.

This allows Android to access the laptop's local Plane server without using its LAN IP address.

<details>
<summary>Click to expand</summary>

### Prerequisites

- Android device with Developer Options enabled.
- ADB installed on the laptop.
- Plane CE running on port `8083`.

### Option A: USB Connection (Recommended)

1. Enable **USB Debugging** on Android.
2. Connect the device to your laptop.
3. Verify the connection:

   ```bash
   adb devices
   ```

4. Forward the Plane port:

   ```bash
   adb reverse tcp:8083 tcp:8083
   ```

5. Open Chrome on Android:

   ```text
   http://127.0.0.1:8083
   ```

### Option B: Wireless Connection

1. Enable **Wireless Debugging** on Android.
2. Select **Pair device with pairing code**.
3. Pair the device:

   ```bash
   adb pair IP_ADDRESS:PAIRING_PORT
   ```

4. Connect to the device using the connection port:

   ```bash
   adb connect IP_ADDRESS:CONNECTION_PORT
   ```

5. Forward the Plane port:

   ```bash
   adb reverse tcp:8083 tcp:8083
   ```

6. Open Chrome on Android:

   ```text
   http://127.0.0.1:8083
   ```

### Notes

- USB connection is recommended for stability.
- Wireless ADB requires both devices to be on the same Wi-Fi network.
- If the ADB connection is interrupted, reconnect and run `adb reverse` again.
- Ensure Plane does not redirect Android to `localhost:8083` or another inaccessible address.
</details>
