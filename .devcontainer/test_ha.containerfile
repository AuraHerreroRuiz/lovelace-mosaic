FROM ghcr.io/home-assistant/home-assistant

COPY frontend_setup.sh /usr/local/bin/frontend_setup.sh
RUN chmod +x /usr/local/bin/frontend_setup.sh
CMD /usr/local/bin/frontend_setup.sh
