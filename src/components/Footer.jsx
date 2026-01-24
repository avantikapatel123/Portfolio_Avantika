import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-br from-gray-900 via-black to-cyan-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-6">

        {/* Social Icons */}
        <div className="flex gap-6 text-3xl items-center">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-400 transition duration-300"
            title="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.linkedin.com/in/avantika-patel-4406b4382"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-300"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://github.com/avantikapatel123"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition duration-300"
            title="GitHub"
          >
            <FaGithub />
          </a>

          {/* Vercel Logo */}
          <a
            href="https://vercel.com/avantika-patels-projects"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition duration-300"
            title="Vercel"
          >
            <img
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVoAAACSCAMAAAAzQ/IpAAAAclBMVEUAAAD////u7u6WlpbCwsLi4uLd3d0QEBAMDAzq6upsbGzR0dHOzs78/PykpKTIyMgkJCSdnZ2AgID19fWurq6IiIhgYGCOjo64uLg2Njbf398eHh5RUVFaWlowMDBlZWVKSkpDQ0OBgYEXFxdzc3MzMzNgYxFZAAADp0lEQVR4nO3Z63aiMBSGYUDQIocqB2VarYdp7/8Wx+wESKCd03KtWWPe509hB2j5uo1BgwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/oN3967/gYRWps1tGaZpm04MWqvpyh9/W3i4U3eE6/4MyDCt7/3uonCZHSbG9w69bqAvd4Tr/gdfbnRZOpVE373ZysFW1uzSbR9E+q1stnZJ06Hpeer/H7/Mn2oOEFm7smrRoMqtMGvkv+RNtqqPNnWIxbVs5xiwk3o6n808u+Mnw5ng6DDveRFuFxtGu7idNKk27VFubTmIPlyb4rq6LMjjkUf2sdt/M8Mt1OPepqaWUmPdKb6It+mjdV3vttq0coRpvEQ708iy+bTXrft8ajr7pU6uxpKcYX6Itxxu/2vXKmW23fXTW4WZYRas7NTNLi4Fk29oVWWF4Eu3Gum93ARbZbdsnJd0ZLi6b3VJtqGWFivaWbJ0kXfAuw83pcI36IC9SKi+boyxE1KThSbS53VONPbK2Jglp2jgw08Sb1CSplY42rPWblAyfZVOir8xPPSotffEl2oPzAnYXYMnYtv3gTnrWjJvteMxu3XdyoJ9DblPEN/WjM2cU+t/nR7SpG62zANsNbbvt82nsUJaSnURb60qnhl/NcNOUi0rHeDGlWF/Qi2jbcMJZgC37tpWhp9tGpjaWRq1nU5VXMp7gTtg67f6MSGfqRbTFNFpnAXY2le0wDyfT40Mn2nR6BTMjT87wIdpmdt/uJ1u5bttwiOLl59EmvxPtqw/Rbma3PblleQ9KJImtFCTrYGVxos3mmcmEsAqeBisvujb/LFpnARb3VTODygPDm3sVK9p+dSVStdbVs/nkO4zHj/b4WbJuckNf7/X+2Q4/i7vy3YlWlnJmpfWhtnP9qfqzOSN/7srWh2jTWarC+eKm07W635f3Mb2MkFf/1YlWD1fj1ddmsq3Gi5UeRDtbePWcl68uDV/vXGQ3rtYLefBS35TZ0UpXh8tF28jaQ31SJo8OYX5d79P+n/Tw0X6VrPslTTmpVPaR0sx2tMF1NuzOO4Wabh492k8WXr29fZwq2B+J7+rhOD2Fqlf8uOI6jUvl/tHuEg2lbKUKDx7tx9fJurfdZlnsntouVXxRd9a72yzPOmt4Lw9xdTx+qxBUWSEl86z3nuX57Kv4xxHX0Zfq8penP/3x8C/OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwNQPyX8fIDOBRrkAAAAASUVORK5CYII="
              alt="Vercel"
              className="w-6 h-6"
            />
          </a>
        </div>

        {/* Footer Text */}
        <p className="text-cyan-300 text-sm text-center mt-4">
          © {new Date().getFullYear()} Avantika Patel. All rights reserved. 💻
        </p>
      </div>
    </footer>
  );
};

export default Footer;
