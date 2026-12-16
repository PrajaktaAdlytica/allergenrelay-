function allergenTeam(full = false) {
  const roles = [
    {
      "role": "Hygiene programmes",
      "bio": "We match equipment names on the production line to the cleaning log so reviewers can tell which surfaces each sign-off covers.",
      "photo": "portraits/hygiene-programmes.webp"
    },
    {
      "role": "Label review",
      "bio": "We compare the run sheet with label revisions to check which packaging was in use for each lot.",
      "photo": "portraits/label-review.webp"
    }
  ]
  const heading = full ? 'h1' : 'h2'
  const subheading = full ? 'h2' : 'h3'
  return `<section class="people-study ${full ? 'people-page' : 'people-preview'}" aria-label="AllergenRelay team">
    <div class="people-wrap">
      <div class="people-heading">
        <p class="people-label">AllergenRelay team</p>
        <${heading}>Between production runs</${heading}>
      </div>
      <div class="people-row">
        ${roles.map(({role, bio, photo}) => `<article>
            <div class="people-photo"><img src="${photo}" alt="" width="502" height="502" loading="lazy" decoding="async"></div>
            <div class="people-text">
              <${subheading}>${role}</${subheading}>${full ? `<p>${bio}</p>` : ''}
            </div>
          </article>`).join('')}
      </div>
      <div class="people-tail">
        <small>Illustrative portraits</small>
        <a href="${full ? '#about' : '#team'}">${full ? 'About AllergenRelay' : 'Explore the team'} <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>`
}
