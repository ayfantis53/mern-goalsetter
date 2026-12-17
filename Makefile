#####################################################################
#					 **React MERN Makefile **						
# 
# @description: This Makefile will npm install test client and server.
# @last-modified: 2026-12-17
#####################################################################

# ===========
# TARGETS.
# ===========

# --- Testing Targets ---

# client unit testing.
client-test:
	cd client && npm install && npm test


# --- Setup Targets ---

# setup client.
client:
	cd client && npm install
# setup server.
server:
	cd server && npm install
# setup app.
app:
	cd client && npm install && \
	cd ../server && npm install


# ===========
# MAINTENANCE.
# ===========

# .PHONY tells Make that 'clean' is not a physical file.
.PHONY: clean

# Clean up build artifacts
clean:
	git clean -fdX