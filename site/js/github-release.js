
document.addEventListener("DOMContentLoaded", async () => {

  const versionElement = document.getElementById("tpy-version");

  // Le script ne fait rien si le composant n'est pas présent
  if (!versionElement) {
    return;
  }

  const releaseLink = document.getElementById("tpy-release-link");
  const dateElement = document.getElementById("tpy-release-date");

  const apiUrl =
    "https://api.github.com/repos/SoDevLog/PyTrading/releases/latest";

  try {

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("GitHub API error : " + response.status);
    }

    const release = await response.json();

    versionElement.textContent = release.tag_name;

    if (releaseLink) {
      releaseLink.href = release.html_url;
    }

    if (dateElement && release.published_at) {

      const date = new Date(release.published_at);

      dateElement.textContent =
        "Publié le " + date.toLocaleDateString("fr-FR");
    }

  } catch (error) {

    versionElement.textContent = "Version indisponible";

    console.error("Erreur GitHub Release :", error);

  }

});
